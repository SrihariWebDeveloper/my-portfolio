import express from 'express';
import {
  getPortfolioData,
  getPublicBlogBySlug,
  getPublicBlogs,
  getPublicGitHub,
  getPublicProjects,
  getPublicTestimonials,
  submitContactMessage,
} from '../controllers/publicController.js';
import { contactRateLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

router.get('/portfolio', getPortfolioData);
router.get('/projects', getPublicProjects);
router.get('/blogs', getPublicBlogs);
router.get('/blogs/:slug', getPublicBlogBySlug);
router.get('/testimonials', getPublicTestimonials);
router.get('/github', getPublicGitHub);
router.post('/contact', contactRateLimiter, submitContactMessage);

export default router;
