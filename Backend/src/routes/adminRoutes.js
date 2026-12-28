import express from 'express';
import {
  certificationCrud,
  createBlogAdmin,
  createTestimonialAdmin,
  deleteBlogAdmin,
  deleteMessageAdmin,
  deleteTestimonialAdmin,
  educationCrud,
  experienceCrud,
  getDashboardOverview,
  getGitHubConfigAdmin,
  getProfileAdmin,
  listBlogsAdmin,
  listMessagesAdmin,
  listTestimonialsAdmin,
  projectCrud,
  refreshGitHubAdmin,
  skillCrud,
  socialLinkCrud,
  updateBlogAdmin,
  updateGitHubConfigAdmin,
  updateMessageAdmin,
  updateProfileAdmin,
  updateTestimonialAdmin,
  uploadImage,
} from '../controllers/adminController.js';
import { requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.use(requireAdmin);

router.get('/overview', getDashboardOverview);
router.post('/upload', upload.single('image'), uploadImage);

router.get('/profile', getProfileAdmin);
router.put('/profile', updateProfileAdmin);

const registerCrud = (path, handlers) => {
  router.get(path, handlers.list);
  router.post(path, handlers.create);
  router.put(`${path}/:id`, handlers.update);
  router.delete(`${path}/:id`, handlers.remove);
};

registerCrud('/social-links', socialLinkCrud);
registerCrud('/skills', skillCrud);
registerCrud('/education', educationCrud);
registerCrud('/experience', experienceCrud);
registerCrud('/projects', projectCrud);
registerCrud('/certifications', certificationCrud);

router.get('/blogs', listBlogsAdmin);
router.post('/blogs', createBlogAdmin);
router.put('/blogs/:id', updateBlogAdmin);
router.delete('/blogs/:id', deleteBlogAdmin);

router.get('/testimonials', listTestimonialsAdmin);
router.post('/testimonials', createTestimonialAdmin);
router.put('/testimonials/:id', updateTestimonialAdmin);
router.delete('/testimonials/:id', deleteTestimonialAdmin);

router.get('/messages', listMessagesAdmin);
router.patch('/messages/:id', updateMessageAdmin);
router.delete('/messages/:id', deleteMessageAdmin);

router.get('/github', getGitHubConfigAdmin);
router.put('/github', updateGitHubConfigAdmin);
router.post('/github/refresh', refreshGitHubAdmin);

export default router;
