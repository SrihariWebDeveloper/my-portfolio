import express from 'express';
import { processTallyWebhook, verifyTallySignature } from '../services/tallyService.js';

const router = express.Router();

router.post('/tally', async (req, res, next) => {
  try {
    const secret = process.env.TALLY_SIGNING_SECRET;
    if (secret) {
      const signature = req.headers['tally-signature'];
      const isValid = verifyTallySignature(req.rawBody, signature, secret);
      if (!isValid) {
        return res.status(401).json({ message: 'Invalid Tally webhook signature' });
      }
    }

    const result = await processTallyWebhook(req.body);
    res.status(result.duplicate ? 200 : 201).json({
      received: true,
      duplicate: result.duplicate,
      testimonialId: result.testimonial._id,
      status: result.testimonial.status,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
