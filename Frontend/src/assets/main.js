import tswreisLogo from './Tswreis.jpg'
import jntuLogo from './Jntuh.jpg'
import medical from './Medical.jpg'
import library from './Library.jpg'
import youtube from './Youtube.jpg'
import aiplay from './AIatore.png'
import air from './Air.jpeg';
import one from './1st.png'
import two from './2nd.png'
import three from './3rd.png'
import four from './4th.png'
import five from './5th.png'

export const skills = [
  "HTML5", 
  "CSS", 
  "JAVASCRIPT", 
  "BOOTSTRAP", 
  "PYTHON", 
  "REACT", 
  "NODE.JS", 
  "C-Program", 
  "Figma UI", 
  "Ms-Excel", 
  "Ms-Word", 
  "Express", 
  "SQL", 
  "MongooDB"
];

export const education =[
  {
    "image": jntuLogo,
    "class": "Bachelor of Technology (B.Tech) – Computer Science & Engineering (AI/ML)",
    "name": "JNTUH (UCEW) Wanaparthy",
    "year": "2023 – 2027",
    "description": "Focused on full-stack web development, data structures, algorithms, cloud deployment, and AI/ML engineering."
  },
  {
    "image":tswreisLogo, 
    "class":"Intermediate (MPC)", 
    "name":"TSWREIS COE Boys, Karimnagar", 
    "year":"2021 – 2023",
    "description": "Completed higher secondary education with a strong foundation in mathematics, physics, and computer science."
  },
  {
    "image":tswreisLogo, 
    "class":"Secondary School (5th – 10th)", 
    "name":"TSWREIS COE Boys, Karimnagar", 
    "year":"2015 – 2021",
    "description": ""
  }
]

export const experience = [
  {
    company: "Self-Employed",
    role: "Freelance Full Stack Developer",
    employmentType: "Freelance",
    startDate: "Oct 2026",
    endDate: "Nov 2026",
    location: "Remote",
    description:
      "Developed a client application using React, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB. Deployed to a Hostinger VPS with push-triggered GitHub Actions CI/CD, SSH, Nginx, and PM2. Integrated Razorpay in test mode and configured production integrations for transactional email, media storage, and Google sign-in.",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "GitHub Actions", "Nginx", "PM2", "Razorpay"],
  },
  {
    company: "Dettroin",
    role: "Full Stack Engineer Intern",
    employmentType: "Internship",
    startDate: "Aug 2026",
    endDate: "Oct 2026",
    location: "Remote",
    description:
      "Contributed to a school ERP system by developing frontend components and interfaces using React.js and TypeScript. Collaborated with a backend team using Django and PostgreSQL on API integration, debugging, and feature development using Git/GitHub workflows.",
    technologies: ["React.js", "TypeScript", "Django", "PostgreSQL", "Git", "GitHub"],
  },
  {
    company: "Code Craft Infotech",
    role: "Full-Stack Developer Intern",
    employmentType: "Internship",
    startDate: "Aug 2025",
    endDate: "Aug 2025",
    location: "Remote",
    description:
      "Developed and deployed a full-stack e-commerce application using React.js, Node.js, Express.js, and MongoDB. Implemented email verification, OTP-based password reset, REST APIs, and responsive interfaces.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
];

export const openSourceContributions = [
  {
    project: "MERN Stack Project",
    role: "Open Source Contributor",
    highlights: [
      "Improved authentication user experience by handling invalid login credential scenarios.",
      "Integrated React Toastify to display real-time toast notifications for login errors.",
      "Enhanced application usability by providing clear and immediate feedback to users.",
      "Contributed through GitHub by identifying issues, implementing fixes, and following best practices.",
    ],
  },
];

export const projects = [
  {
    image: "",
    title: "CricketVault – Production Full-Stack Application",
    description:
      "Deployed the client application on a Hostinger VPS with push-triggered GitHub Actions CI/CD, SSH, Linux, Nginx, and PM2. Integrated Razorpay webhooks, Brevo transactional email, Cloudinary media storage, Google sign-in, environment-based secrets, and health checks.",
    tools: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Nginx",
      "PM2",
      "GitHub Actions",
      "Cloudinary",
      "Razorpay"
    ],
    website: "",
    github: ""
  },
  {
    image: one,
    title: "AnalytIQ - AI Powered Data Analysis Platform",
    description:
      "Built a React.js interface for interactive data exploration and conversational analysis, integrating Google AI/Gemini capabilities to generate analytical insights and summaries through a modern full-stack architecture.",
    tools: [
      "React.js",
      "Node.js",
      "Express.js",
      "Python",
      "MongoDB",
      "Gemini AI",
      "Google ADK"
    ],
    website: "https://data-insights-agent-2.onrender.com", 
    github: "https://github.com/SrihariWebDeveloper/data-insights-agent"
  },
  {
    image: "",
    title: "CI/CD Deployment for React Application",
    description:
      "Created a Jenkins CI pipeline triggered by GitHub Webhooks, integrated SonarQube code quality checks, and configured containerized deployment on AWS EC2 with Docker.",
    tools: [
      "React.js",
      "Jenkins",
      "GitHub Webhooks",
      "SonarQube",
      "Docker",
      "AWS EC2"
    ],
    website: "",
    github: ""
  },
  {
  image: two,
  title: "ShopWave - Full Stack E-Commerce Platform",
  description:
    "Developed a complete MERN-based e-commerce platform featuring secure user authentication, product catalog, shopping cart, order management, and an admin dashboard. Built responsive interfaces and integrated RESTful APIs to deliver a seamless online shopping experience.",
  tools: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT",
    "Bootstrap"
  ],
  website: "https://shopwave-frontend-usv0.onrender.com",
  github: "https://github.com/SrihariWebDeveloper/ShopWave"
},

{
  image: three,
  title: "Full Stack - Secure Authentication System",
  description:
    "Built a secure authentication system supporting user registration, login, password encryption, JWT-based authentication, protected routes, and role-based authorization. Designed reusable authentication middleware and integrated REST APIs for secure access control.",
  tools: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT",
    "REST API"
  ],
  website: "https://secure-user-authentication-system-client.onrender.com",
  github: "https://github.com/SrihariWebDeveloper/Secure_User_Authentication_System"
},

{
  image: four,
  title: "Learning Management System (LMS)",
  description:
    "Developed a modern Learning Management System that enables instructors to manage courses and students to access learning resources through a secure interface. Integrated Clerk Authentication for user management, authentication, and protected routes while providing a responsive learning experience.",
  tools: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Clerk Authentication",
    "REST API"
  ],
  website: "https://lms-vfqo.onrender.com",
  github: "https://github.com/SrihariWebDeveloper/LMS"
}, 
  {
    image: five,
    title: "Freelance Portfolio Website",
    description:
      "Designed and developed a modern portfolio website for a freelance video editor to showcase services, projects, testimonials, and contact information. The website features a responsive design, smooth user experience, and a professional interface tailored to attract potential clients.",
    tools: [
      "React.js",
      "Vite",
      "Tailwind CSS"
    ],
    website: "https://sidharth-portfolio-h5f3.onrender.com",
    github: "https://github.com/SrihariWebDeveloper/frelanace_portfolio"
  },
  {
    image: aiplay,
    title: "AI Task Processing Platform",
    description:
      "Designed a scalable task processing platform that executes AI-powered jobs asynchronously using Redis queues. The system efficiently manages background tasks, improves performance, and ensures reliable execution of AI workflows by separating task processing from user requests.",
    tools: [
      "React.js",
      "Node.js",
      "Express.js",
      "Redis",
      "MongoDB",
      "Queue Management"
    ],
    website: "",
    github: "https://github.com/SrihariWebDeveloper/task"
  },

  {
    image: air,
    title: "Smart Weather Alert System using IoT & AI/ML",
    description:
      "Built an intelligent weather monitoring system that collects real-time environmental data from IoT sensors via ThingSpeak Cloud. Machine Learning models analyze weather patterns to predict conditions and generate timely alerts, helping users respond proactively to changing weather.",
    tools: [
      "Python",
      "Flask",
      "ThingSpeak",
      "ESP32",
      "Machine Learning",
      "MongoDB"
    ],
    website: "",
    github: "https://github.com/SrihariWebDeveloper/Smart-Weather-Alert-System---IoT-and-AI-and-SMS"
  },

  {
    image: library,
    title: "Multi-Tenant SaaS Notes Application",
    description:
      "Developed a secure multi-tenant SaaS notes platform where multiple organizations operate independently within a single application. Each tenant has isolated data, secure authentication, role-based access control, and complete note management capabilities.",
    tools: [
      "React.js",
      "Flask",
      "MongoDB",
      "JWT",
      "REST API"
    ],
    website: "",
    github: "https://github.com/SrihariWebDeveloper/Full_Stack_Saas_Notes_Application"
  },
];
