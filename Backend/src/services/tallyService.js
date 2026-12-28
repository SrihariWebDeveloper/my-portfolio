import crypto from 'crypto';
import Testimonial from '../models/Testimonial.js';

export const verifyTallySignature = (rawBody, signatureHeader, secret) => {
  if (!secret) return true;
  if (!signatureHeader || !rawBody) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('base64');

  try {
    return crypto.timingSafeEqual(
      Buffer.from(signatureHeader),
      Buffer.from(expected)
    );
  } catch {
    return false;
  }
};

const normalizeBoolean = (value) => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value > 0;
  if (Array.isArray(value)) {
    return value.some((item) => normalizeBoolean(item));
  }
  if (typeof value === 'string') {
    const lower = value.trim().toLowerCase();
    return ['yes', 'true', '1', 'agree', 'agreed', 'i agree', 'consent', 'granted', 'ok'].some(
      (token) => lower === token || lower.startsWith(token)
    );
  }
  return false;
};

const resolveOptionText = (field) => {
  if (field.value === null || field.value === undefined) return '';
  if (Array.isArray(field.value) && Array.isArray(field.options)) {
    return field.value
      .map((val) => {
        const match = field.options.find((opt) => opt.id === val || opt.text === val);
        return match ? match.text : String(val);
      })
      .join(', ');
  }
  if (typeof field.value === 'string' && Array.isArray(field.options)) {
    const match = field.options.find((opt) => opt.id === field.value);
    return match ? match.text : field.value;
  }
  return String(field.value);
};

export const mapTallyPayloadToTestimonial = (payload) => {
  const data = payload?.data || payload || {};
  const fields = Array.isArray(data.fields) ? data.fields : [];

  const submissionId = String(
    data.submissionId || data.responseId || payload?.eventId || ''
  ).trim();

  let clientName = '';
  let clientEmail = '';
  let clientRole = '';
  let company = '';
  let projectName = '';
  let feedback = '';
  let highlights = '';
  let overallRating;
  const ratingCategories = [];
  let testimonialPermission = false;
  let publicDisplayConsent = false;

  for (const field of fields) {
    const label = String(field.label || field.title || '').trim();
    const lower = label.toLowerCase();
    const type = String(field.type || '').toUpperCase();
    const rawVal = field.value;

    if (rawVal === null || rawVal === undefined || rawVal === '') continue;

    if (
      type === 'RATING' ||
      type === 'LINEAR_SCALE' ||
      (type === 'INPUT_NUMBER' && lower.includes('rat')) ||
      (typeof rawVal === 'number' && (lower.includes('rating') || lower.includes('score') || lower.includes('satisfaction') || lower.includes('quality') || lower.includes('communication') || lower.includes('timeliness')))
    ) {
      const score = Number(rawVal);
      if (!Number.isNaN(score)) {
        const maxScore = score > 5 ? 10 : 5;
        ratingCategories.push({ label: label || 'Rating', score, maxScore });
        if (lower.includes('overall')) {
          overallRating = score;
        }
      }
      continue;
    }

    if (lower.includes('email')) {
      clientEmail = resolveOptionText(field).trim();
    } else if (
      lower.includes('permission') ||
      lower.includes('testimonial') && (lower.includes('allow') || lower.includes('use') || lower.includes('grant'))
    ) {
      const textVal = resolveOptionText(field);
      testimonialPermission = normalizeBoolean(textVal || rawVal);
    } else if (
      lower.includes('consent') ||
      lower.includes('public') ||
      lower.includes('publish') ||
      lower.includes('display') ||
      lower.includes('website')
    ) {
      const textVal = resolveOptionText(field);
      publicDisplayConsent = normalizeBoolean(textVal || rawVal);
    } else if (lower.includes('company') || lower.includes('organization') || lower.includes('business')) {
      company = resolveOptionText(field).trim();
    } else if (lower.includes('role') || lower.includes('position') || lower.includes('designation') || lower.includes('title')) {
      clientRole = resolveOptionText(field).trim();
    } else if (lower.includes('project') || lower.includes('service')) {
      projectName = resolveOptionText(field).trim();
    } else if (lower.includes('name') && !clientName) {
      clientName = resolveOptionText(field).trim();
    } else if (lower.includes('highlight') || lower.includes('best part') || lower.includes('standout')) {
      highlights = resolveOptionText(field).trim();
    } else if (
      type === 'TEXTAREA' ||
      lower.includes('feedback') ||
      lower.includes('review') ||
      lower.includes('testimonial') ||
      lower.includes('experience') ||
      lower.includes('comment')
    ) {
      const text = resolveOptionText(field).trim();
      feedback = feedback ? `${feedback}\n\n${label}: ${text}` : text;
    }
  }

  if (overallRating === undefined && ratingCategories.length > 0) {
    const sum = ratingCategories.reduce((acc, item) => acc + item.score, 0);
    overallRating = Number((sum / ratingCategories.length).toFixed(1));
  }

  return {
    source: 'tally',
    tallySubmissionId: submissionId || undefined,
    tallyFormId: String(data.formId || 'yXDRKx'),
    clientName: clientName || 'Anonymous Client',
    clientEmail,
    clientRole,
    company,
    projectName,
    overallRating,
    ratingCategories,
    feedback: feedback || highlights || 'No written feedback provided.',
    highlights,
    testimonialPermission,
    publicDisplayConsent,
    status: 'pending',
    isPublished: false,
    isFeatured: false,
    submittedAt: data.createdAt ? new Date(data.createdAt) : new Date(),
    rawPayload: payload,
  };
};

export const processTallyWebhook = async (payload) => {
  const mapped = mapTallyPayloadToTestimonial(payload);

  if (mapped.tallySubmissionId) {
    const existing = await Testimonial.findOne({
      tallySubmissionId: mapped.tallySubmissionId,
    });
    if (existing) {
      return { duplicate: true, testimonial: existing };
    }
  }

  const created = await Testimonial.create(mapped);
  return { duplicate: false, testimonial: created };
};
