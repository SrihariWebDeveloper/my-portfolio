import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { isCloudinaryConfigured, uploadFileToCloudinary } from '../config/cloudinary.js';
import { connectDB } from '../config/db.js';
import Education from '../models/Education.js';
import Experience from '../models/Experience.js';
import GitHubConfig from '../models/GitHubConfig.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import SocialLink from '../models/SocialLink.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendAssetsDir = path.resolve(__dirname, '../../../Frontend/src/assets');
const seedUploadsDir = path.resolve(__dirname, '../../uploads/seed');

const uploadedCache = new Map();

const copyAssetIfExists = async (filename) => {
  if (!filename) return '';
  if (uploadedCache.has(filename)) return uploadedCache.get(filename);

  const src = path.join(frontendAssetsDir, filename);
  if (!fs.existsSync(src)) return '';

  if (isCloudinaryConfigured()) {
    const publicId = path.basename(filename, path.extname(filename));
    const result = await uploadFileToCloudinary(src, 'my-portfolio/seed', publicId);
    uploadedCache.set(filename, result.secure_url);
    return result.secure_url;
  }

  if (!fs.existsSync(seedUploadsDir)) {
    fs.mkdirSync(seedUploadsDir, { recursive: true });
  }
  const dest = path.join(seedUploadsDir, filename);
  if (!fs.existsSync(dest)) {
    fs.copyFileSync(src, dest);
  }
  const localUrl = `/uploads/seed/${filename}`;
  uploadedCache.set(filename, localUrl);
  return localUrl;
};

const initialSkills = [
  // Languages
  { name: 'JavaScript', iconKey: 'javascript', category: 'Languages', colorClass: 'text-yellow-600 bg-yellow-50 border-yellow-100' },
  { name: 'TypeScript', iconKey: 'typescript', category: 'Languages', colorClass: 'text-blue-600 bg-blue-50 border-blue-100' },
  { name: 'Python', iconKey: 'python', category: 'Languages', colorClass: 'text-amber-600 bg-amber-50 border-amber-100' },
  { name: 'C', iconKey: 'c', category: 'Languages', colorClass: 'text-slate-700 bg-slate-50 border-slate-200' },
  { name: 'Java', iconKey: 'java', category: 'Languages', colorClass: 'text-red-600 bg-red-50 border-red-100' },
  // Frontend
  { name: 'React.js', iconKey: 'react', category: 'Frontend', colorClass: 'text-sky-600 bg-sky-50 border-sky-100' },
  { name: 'HTML5', iconKey: 'html5', category: 'Frontend', colorClass: 'text-orange-600 bg-orange-50 border-orange-100' },
  { name: 'CSS3', iconKey: 'css3', category: 'Frontend', colorClass: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
  { name: 'Tailwind CSS', iconKey: 'tailwind', category: 'Frontend', colorClass: 'text-cyan-600 bg-cyan-50 border-cyan-100' },
  { name: 'Bootstrap', iconKey: 'bootstrap', category: 'Frontend', colorClass: 'text-violet-600 bg-violet-50 border-violet-100' },
  { name: 'Redux', iconKey: 'redux', category: 'Frontend', colorClass: 'text-purple-600 bg-purple-50 border-purple-100' },
  // Backend
  { name: 'Node.js', iconKey: 'nodejs', category: 'Backend', colorClass: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
  { name: 'Express.js', iconKey: 'express', category: 'Backend', colorClass: 'text-slate-700 bg-slate-50 border-slate-200' },
  { name: 'Flask', iconKey: 'flask', category: 'Backend', colorClass: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
  { name: 'Django', iconKey: 'django', category: 'Backend', colorClass: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
  { name: 'FastAPI', iconKey: 'fastapi', category: 'Backend', colorClass: 'text-teal-600 bg-teal-50 border-teal-100' },
  // Databases & Storage
  { name: 'MongoDB', iconKey: 'mongodb', category: 'Databases & Storage', colorClass: 'text-green-600 bg-green-50 border-green-100' },
  { name: 'PostgreSQL', iconKey: 'postgresql', category: 'Databases & Storage', colorClass: 'text-blue-700 bg-blue-50 border-blue-100' },
  { name: 'SQL', iconKey: 'mysql', category: 'Databases & Storage', colorClass: 'text-blue-600 bg-blue-50 border-blue-100' },
  { name: 'Cloudinary', iconKey: 'cloudinary', category: 'Databases & Storage', colorClass: 'text-sky-600 bg-sky-50 border-sky-100' },
  // DevOps & Tools
  { name: 'Linux', iconKey: 'linux', category: 'DevOps & Tools', colorClass: 'text-amber-700 bg-amber-50 border-amber-100' },
  { name: 'SSH', iconKey: 'ssh', category: 'DevOps & Tools', colorClass: 'text-slate-700 bg-slate-50 border-slate-200' },
  { name: 'Docker', iconKey: 'docker', category: 'DevOps & Tools', colorClass: 'text-blue-600 bg-blue-50 border-blue-100' },
  { name: 'Nginx', iconKey: 'nginx', category: 'DevOps & Tools', colorClass: 'text-green-700 bg-green-50 border-green-100' },
  { name: 'PM2', iconKey: 'pm2', category: 'DevOps & Tools', colorClass: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
  { name: 'Git', iconKey: 'git', category: 'DevOps & Tools', colorClass: 'text-orange-600 bg-orange-50 border-orange-100' },
  { name: 'GitHub', iconKey: 'github', category: 'DevOps & Tools', colorClass: 'text-slate-800 bg-slate-50 border-slate-100' },
  { name: 'GitHub Actions', iconKey: 'githubactions', category: 'DevOps & Tools', colorClass: 'text-rose-600 bg-rose-50 border-rose-100' },
  { name: 'Jenkins', iconKey: 'jenkins', category: 'DevOps & Tools', colorClass: 'text-blue-600 bg-blue-50 border-blue-100' },
  { name: 'AWS EC2/S3', iconKey: 'aws', category: 'DevOps & Tools', colorClass: 'text-orange-600 bg-orange-50 border-orange-100' },
  { name: 'Redis', iconKey: 'redis', category: 'DevOps & Tools', colorClass: 'text-red-600 bg-red-50 border-red-100' },
  { name: 'SonarQube', iconKey: 'sonarqube', category: 'DevOps & Tools', colorClass: 'text-sky-600 bg-sky-50 border-sky-100' },
  { name: 'Postman', iconKey: 'postman', category: 'DevOps & Tools', colorClass: 'text-orange-600 bg-orange-50 border-orange-100' },
  { name: 'VS Code', iconKey: 'vscode', category: 'DevOps & Tools', colorClass: 'text-blue-600 bg-blue-50 border-blue-100' },
  { name: 'Figma', iconKey: 'figma', category: 'DevOps & Tools', colorClass: 'text-pink-600 bg-pink-50 border-pink-100' },
  // Concepts
  { name: 'REST APIs', iconKey: 'api', category: 'Concepts', colorClass: 'text-blue-600 bg-blue-50 border-blue-100' },
  { name: 'JWT Authentication', iconKey: 'jwt', category: 'Concepts', colorClass: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
  { name: 'CI/CD', iconKey: 'cicd', category: 'Concepts', colorClass: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
  { name: 'Webhooks', iconKey: 'webhook', category: 'Concepts', colorClass: 'text-purple-600 bg-purple-50 border-purple-100' },
  { name: 'Async Workflows & Queues', iconKey: 'queue', category: 'Concepts', colorClass: 'text-cyan-600 bg-cyan-50 border-cyan-100' },
];

const initialSocialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/erukala-srihari-675a42285/', icon: 'bi-linkedin', order: 1 },
  { label: 'GitHub', href: 'https://github.com/SrihariWebDeveloper', icon: 'bi-github', order: 2 },
  { label: 'Instagram', href: 'https://www.instagram.com/sri.haryyy_07', icon: 'bi-instagram', order: 3 },
  { label: 'YouTube', href: 'https://www.youtube.com/@SrihariWebDeveloper', icon: 'bi-youtube', order: 4 },
];

const initialEducation = [
  {
    name: 'JNTUH (UCEW) Wanaparthy',
    degree: 'B.Tech – Computer Science & Engineering (AI/ML)',
    year: '2023 - 2027',
    imageFile: 'Jntuh.jpg',
    order: 1,
  },
  {
    name: 'TSWREIS COE BOYS KARIMNAGAR',
    degree: 'Intermediate',
    year: '(2021-2023)',
    imageFile: 'Tswreis.jpg',
    order: 2,
  },
  {
    name: 'TSWREIS COE BOYS KARIMNAGAR',
    degree: '5th to 10th',
    year: '(2015-2021)',
    imageFile: 'Tswreis.jpg',
    order: 3,
  },
];

const initialExperience = [
  {
    company: 'Self-Employed',
    role: 'Freelance Full Stack Developer',
    employmentType: 'Freelance',
    startDate: 'Oct 2026',
    endDate: 'Nov 2026',
    isCurrent: false,
    location: 'Remote',
    description:
      'Developed a client application using React, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB. Deployed to a Hostinger VPS with push-triggered GitHub Actions CI/CD, SSH, Nginx, and PM2. Integrated Razorpay in test mode along with transactional email, media storage, and Google sign-in.',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'GitHub Actions', 'Nginx', 'PM2', 'Razorpay'],
    order: 1,
    isPublished: true,
  },
  {
    company: 'Dettroin',
    role: 'Full Stack Engineer Intern',
    employmentType: 'Internship',
    startDate: 'Aug 2026',
    endDate: 'Oct 2026',
    isCurrent: false,
    location: 'Remote',
    description:
      'Contributed to a school ERP system by developing frontend components and interfaces using React.js and TypeScript. Collaborated with a backend team using Django and PostgreSQL on API integration, debugging, and feature development using Git/GitHub workflows.',
    technologies: ['React.js', 'TypeScript', 'Django', 'PostgreSQL', 'Git', 'GitHub'],
    order: 2,
    isPublished: true,
  },
  {
    company: 'Code Craft Infotech',
    role: 'Full-Stack Developer Intern',
    employmentType: 'Internship',
    startDate: 'Aug 2025',
    endDate: 'Aug 2025',
    isCurrent: false,
    location: 'Remote',
    description:
      'Developed and deployed a full-stack e-commerce application using React.js, Node.js, Express.js, and MongoDB. Implemented email verification, OTP-based password reset, REST APIs, and responsive interfaces.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    order: 3,
    isPublished: true,
  },
];

const initialProjects = [
  {
    imageFile: '',
    title: 'CricketVault – Production Full-Stack Application',
    description:
      'Deployed the client application on a Hostinger VPS with push-triggered GitHub Actions CI/CD, SSH, Linux, Nginx, and PM2. Integrated Razorpay webhooks, Brevo transactional email, Cloudinary media storage, Google sign-in, environment-based secrets, and health checks.',
    tools: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Nginx', 'PM2', 'GitHub Actions', 'Cloudinary', 'Razorpay'],
    website: '',
    github: '',
    featured: true,
    order: 1,
  },
  {
    imageFile: '1st.png',
    title: 'AnalytIQ - AI Powered Data Analysis Platform',
    description:
      'Built a React.js interface for interactive data exploration and conversational analysis, integrating Google AI/Gemini capabilities to generate analytical insights and summaries through a modern full-stack architecture.',
    tools: ['React.js', 'Node.js', 'Express.js', 'Python', 'MongoDB', 'Gemini AI', 'Google ADK'],
    website: 'https://data-insights-agent-2.onrender.com',
    github: 'https://github.com/SrihariWebDeveloper/data-insights-agent',
    featured: true,
    order: 2,
  },
  {
    imageFile: '',
    title: 'CI/CD Deployment for React Application',
    description:
      'Created a Jenkins CI pipeline triggered by GitHub Webhooks, integrated SonarQube code quality checks, and configured containerized deployment on AWS EC2 with Docker.',
    tools: ['React.js', 'Jenkins', 'GitHub Webhooks', 'SonarQube', 'Docker', 'AWS EC2'],
    website: '',
    github: '',
    featured: true,
    order: 3,
  },
  {
    imageFile: '2nd.png',
    title: 'ShopWave - Full Stack E-Commerce Platform',
    description:
      'Developed a complete MERN-based e-commerce platform featuring product search, filtering, cart management, authentication, email verification, OTP-based password reset, payment workflows, and an admin dashboard.',
    tools: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Bootstrap'],
    website: 'https://shopwave-frontend-usv0.onrender.com',
    github: 'https://github.com/SrihariWebDeveloper/ShopWave',
    featured: true,
    order: 4,
  },
  {
    imageFile: '3rd.png',
    title: 'Full Stack - Secure Authentication System',
    description:
      'Built a secure authentication system supporting user registration, login, password encryption, JWT-based authentication, email verification, OTP-based password reset, protected routes, and role-based authorization.',
    tools: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
    website: 'https://secure-user-authentication-system-client.onrender.com',
    github: 'https://github.com/SrihariWebDeveloper/Secure_User_Authentication_System',
    featured: false,
    order: 5,
  },
  {
    imageFile: '4th.png',
    title: 'Learning Management System (LMS)',
    description:
      'Developed a modern Learning Management System that enables instructors to manage courses and students to access learning resources through a secure interface. Integrated Clerk Authentication for user management, authentication, and protected routes while providing a responsive learning experience.',
    tools: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Clerk Authentication', 'REST API'],
    website: 'https://lms-vfqo.onrender.com',
    github: 'https://github.com/SrihariWebDeveloper/LMS',
    featured: false,
    order: 6,
  },
  {
    imageFile: '5th.png',
    title: 'Freelance Portfolio Website',
    description:
      'Designed and developed a modern portfolio website for a freelance video editor to showcase services, projects, testimonials, and contact information. The website features a responsive design, smooth user experience, and a professional interface tailored to attract potential clients.',
    tools: ['React.js', 'Vite', 'Tailwind CSS'],
    website: 'https://sidharth-portfolio-h5f3.onrender.com',
    github: 'https://github.com/SrihariWebDeveloper/frelanace_portfolio',
    featured: false,
    order: 7,
  },
  {
    imageFile: 'AIatore.png',
    title: 'AI Task Processing Platform',
    description:
      'Designed a scalable task processing platform that executes AI-powered jobs asynchronously using Redis queues. The system efficiently manages background tasks, improves performance, and ensures reliable execution of AI workflows by separating task processing from user requests.',
    tools: ['React.js', 'Node.js', 'Express.js', 'Redis', 'MongoDB', 'Queue Management'],
    website: '',
    github: 'https://github.com/SrihariWebDeveloper/task',
    featured: false,
    order: 8,
  },
  {
    imageFile: 'Air.jpeg',
    title: 'Smart Weather Alert System using IoT & AI/ML',
    description:
      'Built an intelligent weather monitoring system that collects real-time environmental data from IoT sensors via ThingSpeak Cloud. Machine Learning models analyze weather patterns to predict conditions and generate timely alerts, helping users respond proactively to changing weather.',
    tools: ['Python', 'Flask', 'ThingSpeak', 'ESP32', 'Machine Learning', 'MongoDB'],
    website: '',
    github: 'https://github.com/SrihariWebDeveloper/Smart-Weather-Alert-System---IoT-and-AI-and-SMS',
    featured: false,
    order: 9,
  },
  {
    imageFile: 'Library.jpg',
    title: 'Multi-Tenant SaaS Notes Application',
    description:
      'Developed a secure multi-tenant SaaS notes platform where multiple organizations operate independently within a single application. Each tenant has isolated data, secure authentication, role-based access control, and complete note management capabilities.',
    tools: ['React.js', 'Flask', 'MongoDB', 'JWT', 'REST API'],
    website: '',
    github: 'https://github.com/SrihariWebDeveloper/Full_Stack_Saas_Notes_Application',
    featured: false,
    order: 10,
  },
];

const seedContent = async () => {
  await connectDB(process.env.MONGODB_URI);

  if ((await Profile.countDocuments()) === 0) {
    const avatarUrl = await copyAssetIfExists('user.jpg');
    await Profile.create({ avatarUrl });
    console.log('Seeded Profile');
  } else if (isCloudinaryConfigured()) {
    const profile = await Profile.findOne();
    if (profile && (!profile.avatarUrl || profile.avatarUrl.startsWith('/uploads/seed/'))) {
      profile.avatarUrl = await copyAssetIfExists('user.jpg');
      await profile.save();
      console.log('Migrated Profile avatar to Cloudinary');
    }
  }

  if ((await SocialLink.countDocuments()) === 0) {
    await SocialLink.insertMany(initialSocialLinks);
    console.log(`Seeded ${initialSocialLinks.length} SocialLinks`);
  }

  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany(
      initialSkills.map((s, idx) => ({ ...s, order: idx + 1, isActive: true }))
    );
    console.log(`Seeded ${initialSkills.length} Skills`);
  }

  if ((await Education.countDocuments()) === 0) {
    const eduDocs = await Promise.all(
      initialEducation.map(async (edu) => ({
        name: edu.name,
        degree: edu.degree,
        year: edu.year,
        imageUrl: await copyAssetIfExists(edu.imageFile),
        order: edu.order,
        isActive: true,
      }))
    );
    await Education.insertMany(eduDocs);
    console.log(`Seeded ${initialEducation.length} Education entries`);
  } else if (isCloudinaryConfigured()) {
    for (const edu of initialEducation) {
      const existing = await Education.findOne({ name: edu.name, degree: edu.degree });
      if (existing && (!existing.imageUrl || existing.imageUrl.startsWith('/uploads/seed/'))) {
        existing.imageUrl = await copyAssetIfExists(edu.imageFile);
        await existing.save();
      }
    }
  }

  if ((await Experience.countDocuments()) === 0) {
    await Experience.insertMany(initialExperience);
    console.log(`Seeded ${initialExperience.length} Experience entries`);
  }

  if ((await Project.countDocuments()) === 0) {
    const projDocs = await Promise.all(
      initialProjects.map(async (proj) => ({
        title: proj.title,
        description: proj.description,
        tools: proj.tools,
        imageUrl: proj.imageFile ? await copyAssetIfExists(proj.imageFile) : '',
        website: proj.website,
        github: proj.github,
        featured: proj.featured,
        order: proj.order,
        isPublished: true,
      }))
    );
    await Project.insertMany(projDocs);
    console.log(`Seeded ${initialProjects.length} Projects`);
  } else if (isCloudinaryConfigured()) {
    for (const proj of initialProjects) {
      if (!proj.imageFile) continue;
      const existing = await Project.findOne({ title: proj.title });
      if (existing && (!existing.imageUrl || existing.imageUrl.startsWith('/uploads/seed/'))) {
        existing.imageUrl = await copyAssetIfExists(proj.imageFile);
        await existing.save();
      }
    }
    console.log('Migrated existing Project seed images to Cloudinary');
  }

  if ((await GitHubConfig.countDocuments()) === 0) {
    await GitHubConfig.create({
      username: process.env.GITHUB_USERNAME || 'SrihariWebDeveloper',
    });
    console.log('Seeded GitHubConfig');
  }

  console.log('Content migration complete.');
  process.exit(0);
};

seedContent().catch((error) => {
  console.error('Content seed failed:', error);
  process.exit(1);
});
