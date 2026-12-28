import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    greeting: { type: String, default: "Hello 👋, I'm" },
    firstName: { type: String, default: 'Erukala' },
    lastName: { type: String, default: 'Srihari' },
    headline: { type: String, default: 'Final-Semester B.Tech CSE (AI/ML) Student' },
    bio: {
      type: String,
      default:
        'Final-semester B.Tech student in Computer Science and Engineering (AI-ML) with hands-on full-stack development experience through internships and freelance client work. Skilled in React.js, TypeScript, Node.js, Express.js, Python, and database integration, with production deployment experience on Linux VPS using Nginx, PM2, and GitHub Actions CI/CD.',
    },
    rolesLine: {
      type: String,
      default: 'Full-Stack Developer | React.js & TypeScript | Node.js & Python | DevOps & CI/CD',
    },
    location: { type: String, default: 'JNTUH (UCEW), Wanaparthy' },
    avatarUrl: { type: String, default: '' },
    resumeUrl: {
      type: String,
      default: 'https://drive.google.com/file/d/1STsPey4FAPczSzENGTFaTiM6U8WJUs7x/view?usp=drive_link',
    },
    aboutTitle: { type: String, default: 'About Me' },
    aboutText: {
      type: String,
      default:
        'Final-semester B.Tech student in Computer Science and Engineering (AI-ML) with hands-on full-stack development experience through internships and freelance client work. Interested in building reliable, production-ready web applications.',
    },
    alwaysLearning: {
      type: [String],
      default: [
        'Kubernetes',
        'AWS',
        'DSA',
        'Agent Development Kit(Google ADK)',
        'Advanced DevOps',
        'System Design',
      ],
    },
    contactEmail: { type: String, default: 'sriharidev07@gmail.com' },
    contactMailtoEmail: { type: String, default: 'sriharidev07@gmail.com' },
    contactPhone: { type: String, default: '+91 99081 80521' },
    contactTelPhone: { type: String, default: '+919908180521' },
    contactLocation: { type: String, default: 'Peddapalli , Telangana, India' },
    footerSubtitle: { type: String, default: "Let's Connect" },
    footerTitle: { type: String, default: 'Have an idea or opportunity?' },
    footerDescription: {
      type: String,
      default:
        "I'm open to internships, freelance projects, collaborations, and full stack web development work. Send me a message and I'll get back to you.",
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
