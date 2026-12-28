import Blog from '../models/Blog.js';
import Certification from '../models/Certification.js';
import ContactMessage from '../models/ContactMessage.js';
import Education from '../models/Education.js';
import Experience from '../models/Experience.js';
import GitHubConfig from '../models/GitHubConfig.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import SocialLink from '../models/SocialLink.js';
import Testimonial from '../models/Testimonial.js';
import { fetchGitHubData } from '../services/githubService.js';

const slugify = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const getDashboardOverview = async (_req, res, next) => {
  try {
    const [
      skillsCount,
      educationCount,
      experienceCount,
      projectsCount,
      certificationsCount,
      blogsCount,
      publishedBlogsCount,
      testimonialsCount,
      pendingTestimonialsCount,
      messagesCount,
      unreadMessagesCount,
      recentMessages,
      recentTestimonials,
      githubConfig,
    ] = await Promise.all([
      Skill.countDocuments(),
      Education.countDocuments(),
      Experience.countDocuments(),
      Project.countDocuments(),
      Certification.countDocuments(),
      Blog.countDocuments(),
      Blog.countDocuments({ status: 'published' }),
      Testimonial.countDocuments(),
      Testimonial.countDocuments({ status: 'pending' }),
      ContactMessage.countDocuments(),
      ContactMessage.countDocuments({ status: 'new' }),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
      Testimonial.find().sort({ submittedAt: -1 }).limit(5).select('-rawPayload').lean(),
      GitHubConfig.findOne().select('-cachedData').lean(),
    ]);

    res.json({
      counts: {
        skills: skillsCount,
        education: educationCount,
        experience: experienceCount,
        projects: projectsCount,
        certifications: certificationsCount,
        blogs: blogsCount,
        publishedBlogs: publishedBlogsCount,
        testimonials: testimonialsCount,
        pendingTestimonials: pendingTestimonialsCount,
        messages: messagesCount,
        unreadMessages: unreadMessagesCount,
      },
      recentMessages,
      recentTestimonials,
      githubConfig,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No image file uploaded' });
  }
  res.status(201).json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
  });
};

export const getProfileAdmin = async (_req, res, next) => {
  try {
    let profile = await Profile.findOne().lean();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.json({ profile });
  } catch (error) {
    next(error);
  }
};

export const updateProfileAdmin = async (req, res, next) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(req.body);
    } else {
      Object.assign(profile, req.body);
      await profile.save();
    }
    res.json({ profile, message: 'Profile updated successfully' });
  } catch (error) {
    next(error);
  }
};

export const createCrudHandlers = (Model, entityName, defaultSort = { order: 1, createdAt: -1 }) => ({
  list: async (_req, res, next) => {
    try {
      const items = await Model.find().sort(defaultSort).lean();
      res.json({ items });
    } catch (error) {
      next(error);
    }
  },
  create: async (req, res, next) => {
    try {
      const item = await Model.create(req.body);
      res.status(201).json({ item, message: `${entityName} created successfully` });
    } catch (error) {
      next(error);
    }
  },
  update: async (req, res, next) => {
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!item) return res.status(404).json({ message: `${entityName} not found` });
      res.json({ item, message: `${entityName} updated successfully` });
    } catch (error) {
      next(error);
    }
  },
  remove: async (req, res, next) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: `${entityName} not found` });
      res.json({ message: `${entityName} deleted successfully` });
    } catch (error) {
      next(error);
    }
  },
});

export const socialLinkCrud = createCrudHandlers(SocialLink, 'Social link', { order: 1, createdAt: 1 });
export const skillCrud = createCrudHandlers(Skill, 'Skill', { order: 1, createdAt: 1 });
export const educationCrud = createCrudHandlers(Education, 'Education', { order: 1, createdAt: 1 });
export const experienceCrud = createCrudHandlers(Experience, 'Experience', { order: 1, createdAt: -1 });
export const projectCrud = createCrudHandlers(Project, 'Project', { order: 1, createdAt: -1 });
export const certificationCrud = createCrudHandlers(Certification, 'Certification', { order: 1, createdAt: -1 });

export const listBlogsAdmin = async (_req, res, next) => {
  try {
    const items = await Blog.find().sort({ createdAt: -1 }).lean();
    res.json({ items });
  } catch (error) {
    next(error);
  }
};

export const createBlogAdmin = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (!data.slug && data.title) {
      data.slug = slugify(data.title);
    }
    if (data.status === 'published' && !data.publishedAt) {
      data.publishedAt = new Date();
    }
    const item = await Blog.create(data);
    res.status(201).json({ item, message: 'Article created successfully' });
  } catch (error) {
    next(error);
  }
};

export const updateBlogAdmin = async (req, res, next) => {
  try {
    const existing = await Blog.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Article not found' });

    const data = { ...req.body };
    if (!data.slug && data.title) {
      data.slug = slugify(data.title);
    }
    if (data.status === 'published' && !existing.publishedAt && !data.publishedAt) {
      data.publishedAt = new Date();
    }
    Object.assign(existing, data);
    await existing.save();
    res.json({ item: existing, message: 'Article updated successfully' });
  } catch (error) {
    next(error);
  }
};

export const deleteBlogAdmin = async (req, res, next) => {
  try {
    const item = await Blog.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Article not found' });
    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const listTestimonialsAdmin = async (_req, res, next) => {
  try {
    const items = await Testimonial.find().sort({ submittedAt: -1, createdAt: -1 }).lean();
    res.json({ items });
  } catch (error) {
    next(error);
  }
};

export const createTestimonialAdmin = async (req, res, next) => {
  try {
    const item = await Testimonial.create({
      ...req.body,
      source: req.body.source || 'manual',
    });
    res.status(201).json({ item, message: 'Testimonial created successfully' });
  } catch (error) {
    next(error);
  }
};

export const updateTestimonialAdmin = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' });

    Object.assign(testimonial, req.body);

    if (
      testimonial.isPublished &&
      (!testimonial.testimonialPermission ||
        !testimonial.publicDisplayConsent ||
        testimonial.status !== 'approved')
    ) {
      return res.status(400).json({
        message:
          'Cannot publish testimonial without approved status, testimonial permission, and public display consent.',
      });
    }

    await testimonial.save();
    res.json({ item: testimonial, message: 'Testimonial updated successfully' });
  } catch (error) {
    next(error);
  }
};

export const deleteTestimonialAdmin = async (req, res, next) => {
  try {
    const item = await Testimonial.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Testimonial not found' });
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const listMessagesAdmin = async (_req, res, next) => {
  try {
    const items = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    res.json({ items });
  } catch (error) {
    next(error);
  }
};

export const updateMessageAdmin = async (req, res, next) => {
  try {
    const item = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, adminNotes: req.body.adminNotes },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: 'Message not found' });
    res.json({ item, message: 'Message updated successfully' });
  } catch (error) {
    next(error);
  }
};

export const deleteMessageAdmin = async (req, res, next) => {
  try {
    const item = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const getGitHubConfigAdmin = async (_req, res, next) => {
  try {
    let config = await GitHubConfig.findOne();
    if (!config) {
      config = await GitHubConfig.create({
        username: process.env.GITHUB_USERNAME || 'SrihariWebDeveloper',
      });
    }
    res.json({ config });
  } catch (error) {
    next(error);
  }
};

export const updateGitHubConfigAdmin = async (req, res, next) => {
  try {
    let config = await GitHubConfig.findOne();
    if (!config) {
      config = await GitHubConfig.create(req.body);
    } else {
      const usernameChanged = req.body.username && req.body.username !== config.username;
      Object.assign(config, req.body);
      if (usernameChanged) {
        config.cachedData = null;
        config.lastFetchedAt = null;
      }
      await config.save();
    }
    res.json({ config, message: 'GitHub settings saved successfully' });
  } catch (error) {
    next(error);
  }
};

export const refreshGitHubAdmin = async (_req, res, next) => {
  try {
    const data = await fetchGitHubData(true);
    res.json({ data, message: 'GitHub data refreshed' });
  } catch (error) {
    next(error);
  }
};
