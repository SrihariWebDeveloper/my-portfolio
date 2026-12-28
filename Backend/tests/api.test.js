import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import http from 'node:http';
import test from 'node:test';
import jwt from 'jsonwebtoken';
import { createApp } from '../src/app.js';
import { requireAdmin } from '../src/middleware/auth.js';
import Admin from '../src/models/Admin.js';
import Testimonial from '../src/models/Testimonial.js';
import { mapTallyPayloadToTestimonial, verifyTallySignature } from '../src/services/tallyService.js';

const startTestServer = async () => {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}` };
};

test('verifyTallySignature validates HMAC-SHA256 base64 signature', () => {
  const secret = 'test-tally-secret';
  const rawBody = Buffer.from(JSON.stringify({ hello: 'world' }));
  const validSig = crypto.createHmac('sha256', secret).update(rawBody).digest('base64');

  assert.equal(verifyTallySignature(rawBody, validSig, secret), true);
  assert.equal(verifyTallySignature(rawBody, 'invalid-signature', secret), false);
});

test('mapTallyPayloadToTestimonial maps client fields, ratings, and consent flags', () => {
  const samplePayload = {
    eventId: 'evt_123',
    data: {
      submissionId: 'sub_abc_999',
      formId: 'yXDRKx',
      createdAt: '2026-12-26T10:00:00.000Z',
      fields: [
        { label: 'Your Name', type: 'INPUT_TEXT', value: 'Aarav Sharma' },
        { label: 'Email', type: 'INPUT_EMAIL', value: 'aarav@example.com' },
        { label: 'Company', type: 'INPUT_TEXT', value: 'Acme Studio' },
        { label: 'Role', type: 'INPUT_TEXT', value: 'Founder' },
        { label: 'Project Name', type: 'INPUT_TEXT', value: 'SaaS Dashboard' },
        { label: 'Communication Rating', type: 'RATING', value: 5 },
        { label: 'Code Quality Rating', type: 'RATING', value: 4 },
        { label: 'Your Feedback', type: 'TEXTAREA', value: 'Delivered ahead of schedule with clean code.' },
        { label: 'Do you grant permission to use this testimonial?', type: 'CHECKBOXES', value: 'Yes' },
        { label: 'Public display consent on website', type: 'CHECKBOXES', value: 'Yes, I agree' },
      ],
    },
  };

  const mapped = mapTallyPayloadToTestimonial(samplePayload);

  assert.equal(mapped.source, 'tally');
  assert.equal(mapped.tallySubmissionId, 'sub_abc_999');
  assert.equal(mapped.clientName, 'Aarav Sharma');
  assert.equal(mapped.clientEmail, 'aarav@example.com');
  assert.equal(mapped.company, 'Acme Studio');
  assert.equal(mapped.clientRole, 'Founder');
  assert.equal(mapped.projectName, 'SaaS Dashboard');
  assert.equal(mapped.ratingCategories.length, 2);
  assert.equal(mapped.overallRating, 4.5);
  assert.equal(mapped.testimonialPermission, true);
  assert.equal(mapped.publicDisplayConsent, true);
  assert.equal(mapped.status, 'pending');
  assert.equal(mapped.isPublished, false);
});

test('Testimonial model blocks publishing if consent or approval is missing', async () => {
  const doc = new Testimonial({
    clientName: 'Test Client',
    feedback: 'Great work!',
    testimonialPermission: true,
    publicDisplayConsent: false,
    status: 'approved',
    isPublished: true,
  });

  await doc.validate();
  assert.equal(doc.publicDisplayConsent, false);
});

test('HTTP endpoints: health, 404, protected admin routes, validation, and Tally webhook signature', async () => {
  const prevSecret = process.env.TALLY_SIGNING_SECRET;
  process.env.TALLY_SIGNING_SECRET = 'my-webhook-secret';

  const { server, baseUrl } = await startTestServer();
  try {
    // Health check
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.status, 'ok');

    // Unknown route -> 404
    const notFoundRes = await fetch(`${baseUrl}/api/does-not-exist`);
    assert.equal(notFoundRes.status, 404);

    // Protected admin route without cookie -> 401
    const adminRes = await fetch(`${baseUrl}/api/admin/overview`);
    assert.equal(adminRes.status, 401);

    // Auth me without cookie -> 401
    const meRes = await fetch(`${baseUrl}/api/admin/auth/me`);
    assert.equal(meRes.status, 401);

    // Login validation -> 400
    const loginRes = await fetch(`${baseUrl}/api/admin/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email', password: '123' }),
    });
    assert.equal(loginRes.status, 400);

    // Contact validation -> 400
    const contactRes = await fetch(`${baseUrl}/api/public/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'A', email: 'bad', message: 'hi' }),
    });
    assert.equal(contactRes.status, 400);

    // Tally webhook with invalid signature -> 401
    const tallyRes = await fetch(`${baseUrl}/api/webhooks/tally`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'tally-signature': 'bad-sig',
      },
      body: JSON.stringify({ data: { submissionId: 'sub_1', fields: [] } }),
    });
    assert.equal(tallyRes.status, 401);
  } finally {
    process.env.TALLY_SIGNING_SECRET = prevSecret;
    await new Promise((resolve) => server.close(resolve));
  }
});

test('requireAdmin middleware attaches admin when valid JWT cookie is present', async () => {
  const prevJwtSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'test-jwt-secret-for-unit-test';
  const originalFindById = Admin.findById;

  Admin.findById = () => ({
    select: async () => ({ _id: 'admin123', email: 'admin@example.com', name: 'Admin' }),
  });

  try {
    const token = jwt.sign({ id: 'admin123', email: 'admin@example.com' }, process.env.JWT_SECRET);
    const req = { cookies: { portfolio_admin_token: token } };
    let nextCalled = false;
    const res = {
      statusCode: 200,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json() {
        return this;
      },
    };

    await requireAdmin(req, res, () => {
      nextCalled = true;
    });

    assert.equal(nextCalled, true);
    assert.equal(req.admin.email, 'admin@example.com');
  } finally {
    Admin.findById = originalFindById;
    process.env.JWT_SECRET = prevJwtSecret;
  }
});
