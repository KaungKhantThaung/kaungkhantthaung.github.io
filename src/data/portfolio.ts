import type {
  CaseStudy,
  EducationItem,
  ExperienceItem,
  ProfileConfig,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE: ProfileConfig = {
  name: 'Kaung Khant Thaung',
  initials: 'KKT',
  role: 'Software Developer | Java, Angular, Flutter',
  tagline:
    'Building maintainable enterprise web applications, backend services, and clean user interfaces.',
  availability: 'Full-Stack & Cross-Platform Developer',
  location: 'Yangon, Myanmar',
  aboutParagraphs: [
    'I am a software developer with a B.Sc. (Hons) in Computer Science from the University of Sunderland and hands-on experience building production Java and Angular applications.',
    'Alongside my enterprise work, I am actively expanding my frontend engineering skills with React and TypeScript—focusing on clean architecture, accessible UI, and modern agent-driven development workflows.',
  ],
  email: 'kaungkhant7125@gmail.com',
  githubUrl: 'https://github.com/KaungKhantThaung',
  linkedinUrl: 'https://www.linkedin.com/in/kaung-khant-thaung-757450273',
  portfolioRepoUrl: 'https://github.com/KaungKhantThaung/kaungkhantthaung.github.io',
  // Drop your PDF at `public/resume.pdf` and set this to 'resume.pdf' when ready.
  resumeFileName: '',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mit-software-developer',
    role: 'Software Developer',
    company: 'Myanmar Information Technology (MIT)',
    domain: 'Financial Services',
    startYear: 2026,
    startMonth: 2,
    location: 'Myanmar',
    summary:
      'Contributing to backend services, web interfaces, and reporting modules for enterprise financial software.',
    highlights: [
      'Develop and maintain full-stack features using Java and Angular across active enterprise modules.',
      'Supported financial reporting modernization using Java services, Angular interfaces, and JasperReports.',
      'Assisted with a 1-month mobile wallet handover sprint using Flutter to support ongoing delivery.',
    ],
    stack: ['JavaEE', 'Spring Boot', 'Angular', 'TypeScript', 'JasperReports', 'Flutter'],
    confidentialNote:
      'Specific system architecture, data layers, and proprietary implementation details are omitted for security.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'react-portfolio',
    title: 'Engineering Portfolio (React & TypeScript)',
    category: 'Frontend Architecture',
    badge: 'Public · Open Source',
    isConfidential: false,
    summary:
      'A fast, accessible static portfolio built with React 19, TypeScript, and Tailwind CSS v4, deployed automatically via GitHub Actions.',
    problem:
      'Needed a lightweight, zero-backend personal website to showcase engineering background, education, and technical focus while respecting workplace confidentiality.',
    approach: [
      'Separated typed content modules, date-tenure calculations, and UI components for simple long-term updates.',
      'Implemented persistent Light/Dark theming without page-load flash, responsive layouts, and keyboard-accessible case study modals.',
      'Configured automated CI/CD builds and deployments to GitHub Pages using Vite and GitHub Actions.',
    ],
    impact: [
      'Instant static delivery on GitHub Pages with automated build verification on every push.',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'GitHub Actions'],
    repoUrl: PROFILE.portfolioRepoUrl,
  },
  {
    id: 'enterprise-financial-reporting',
    title: 'Enterprise Financial & Reporting Modules',
    category: 'Professional Experience',
    badge: 'Production · Confidential',
    isConfidential: true,
    summary:
      'High-level overview of full-stack feature delivery and reporting modernization in an enterprise financial environment.',
    problem:
      'Legacy reporting and evolving financial workflows required cleaner separation between frontend views, backend processing, and report generation.',
    approach: [
      'Built structured Angular views paired with Java backend endpoints for parameterized report workflows.',
      'Migrated reporting outputs to maintainable JasperReports templates verified against existing outputs.',
      'Collaborated on incremental module updates while preserving production stability and security standards.',
    ],
    impact: [
      'Improved maintainability across reporting components and delivered reliable updates inside active production systems.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'JasperReports', 'REST APIs'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend-data',
    title: 'Backend & Data',
    subtitle: 'Server-side application and database skills',
    skills: [
      { name: 'Java (JavaEE & Spring Boot)', context: 'Enterprise Backend & REST Services' },
      { name: 'PostgreSQL & MSSQL', context: 'Relational Databases & Query Design' },
      { name: 'RESTful API Design', context: 'Service Integration & Validation' },
      { name: 'JasperReports', context: 'Structured Financial Reporting' },
    ],
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend & Mobile',
    subtitle: 'Web interfaces and cross-platform development',
    skills: [
      { name: 'Angular & TypeScript', context: 'Modular Enterprise Web UI' },
      { name: 'React', context: 'Active Focus · Modern Web Apps' },
      { name: 'HTML5, CSS3 & Tailwind CSS', context: 'Responsive UI & Theming' },
      { name: 'Flutter & Dart', context: 'Cross-Platform Mobile Experience' },
    ],
  },
  {
    id: 'practices-tools',
    title: 'Engineering Practices',
    subtitle: 'Workflows and software delivery habits',
    skills: [
      { name: 'Git & GitHub Actions', context: 'Version Control & CI/CD' },
      { name: 'Legacy System Migration', context: 'Incremental Modernization' },
      { name: 'Security-Minded Delivery', context: 'Confidential & Reliable Systems' },
      { name: 'Agent-Driven Development', context: 'AI-Assisted Spec, Review & Delivery' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bsc-sunderland',
    degree: 'B.Sc. (Hons) in Computer Science',
    institution: 'University of Sunderland (UK)',
    partnerOrLocation: 'Studied via British United College, Myanmar',
    status: 'Nov 2025',
    highlight:
      'UK Honours Computer Science degree focused on software engineering principles, algorithms, and systems development.',
  },
  {
    id: 'pearson-diploma',
    degree: 'Pearson Diploma in Computing (Software Engineering)',
    institution: 'Pearson',
    partnerOrLocation: 'Studied via Info Myanmar College',
    status: 'Aug 2024',
    highlight:
      'Practical software engineering foundation bridging directly into the UK Computer Science Honours pathway.',
  },
  {
    id: 'ba-english',
    degree: 'B.A. in English',
    institution: 'Yangon University of Distance Education',
    status: 'Expected Jan 2027',
    highlight:
      'Strengthening formal written and verbal English communication for international engineering collaboration.',
  },
];
