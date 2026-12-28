import { z } from 'zod';
import Blog from '../models/Blog.js';
import Certification from '../models/Certification.js';
import ContactMessage from '../models/ContactMessage.js';
import Education from '../models/Education.js';
import Experience from '../models/Experience.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import SocialLink from '../models/SocialLink.js';
import Testimonial from '../models/Testimonial.js';
import { sendContactEmail } from '../services/emailService.js';
import { fetchGitHubData } from '../services/githubService.js';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(120),
  email: z.string().trim().email('Valid email is required').max(160),
  subject: z.string().trim().max(200).optional().default('Portfolio enquiry'),
  message: z.string().trim().min(5, 'Message must be at least 5 characters').max(5000),
});

export const getPortfolioData = async (_req, res, next) => {
  try {
    const [
      profile,
      socialLinks,
      skills,
      education,
      projects,
      experience,
      certifications,
      testimonials,
      publishedBlogsCount,
    ] = await Promise.all([
      Profile.findOne().lean(),
      SocialLink.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Skill.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Education.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Project.find({ isPublished: true }).sort({ order: 1, createdAt: -1 }).lean(),
      Experience.find({ isPublished: true }).sort({ order: 1, createdAt: -1 }).lean(),
      Certification.find({ isPublished: true }).sort({ order: 1, createdAt: -1 }).lean(),
      Testimonial.find({
        isPublished: true,
        status: 'approved',
        testimonialPermission: true,
        publicDisplayConsent: true,
      })
        .select('-rawPayload -clientEmail')
        .sort({ isFeatured: -1, submittedAt: -1 })
        .lean(),
      Blog.countDocuments({ status: 'published' }),
    ]);

    const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

    res.json({
      profile,
      socialLinks,
      skills,
      education,
      projects,
      featuredProjects: featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4),
      experience,
      certifications,
      testimonials,
      publishedBlogsCount,
    });
  } catch (error) {
    next(error);
  }
};

export const getPublicProjects = async (_req, res, next) => {
  try {
    const projects = await Project.find({ isPublished: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.json({ projects });
  } catch (error) {
    next(error);
  }
};

export const getPublicBlogs = async (_req, res, next) => {
  try {
    const blogs = await Blog.find({ status: 'published' })
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean();
    res.json({ blogs });
  } catch (error) {
    next(error);
  }
};

export const getPublicBlogBySlug = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, status: 'published' }).lean();
    if (!blog) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.json({ blog });
  } catch (error) {
    next(error);
  }
};

export const getPublicTestimonials = async (_req, res, next) => {
  try {
    const testimonials = await Testimonial.find({
      isPublished: true,
      status: 'approved',
      testimonialPermission: true,
      publicDisplayConsent: true,
    })
      .select('-rawPayload -clientEmail')
      .sort({ isFeatured: -1, submittedAt: -1 })
      .lean();
    res.json({ testimonials });
  } catch (error) {
    next(error);
  }
};

export const getPublicGitHub = async (_req, res, next) => {
  try {
    const data = await fetchGitHubData(false);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const submitContactMessage = async (req, res, next) => {
  try {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.issues[0]?.message || 'Invalid contact form data',
      });
    }

    const saved = await ContactMessage.create({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject || 'Portfolio enquiry',
      message: parsed.data.message,
    });

    try {
      await sendContactEmail({
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject || 'Portfolio enquiry',
        message: parsed.data.message,
      });
    } catch (emailError) {
      console.error('[submitContactMessage] Failed to send email notification:', emailError.message);
    }

    res.status(201).json({
      message: 'Message sent successfully',
      id: saved._id,
    });
  } catch (error) {
    next(error);
  }
};
