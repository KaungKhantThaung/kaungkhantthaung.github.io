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
    'Building reliable core banking workflows, modular web applications, and clean relational data architectures.',
  availability: 'Open to Software Engineering Opportunities',
  location: 'Yangon, Myanmar · Remote-Ready',
  aboutParagraphs: [
    'I am a software developer working in Financial Services at Myanmar Information Technology (MIT), where I build and maintain production features for Core Banking systems using Java, Angular, and PostgreSQL.',
    'My day-to-day work spans legacy reporting migrations, multi-schema database design, JSONB-driven dynamic forms, and secure document storage integrations. Alongside my core stack, I hold a UK Computer Science Honours degree and am actively expanding my frontend toolkit with React and TypeScript.',
  ],
  // TODO: Replace with your real email, GitHub, and LinkedIn before publishing.
  email: 'your.email@example.com',
  githubUrl: 'https://github.com/your-username',
  linkedinUrl: 'https://www.linkedin.com/in/your-profile',
  portfolioRepoUrl: 'https://github.com/your-username/your-username.github.io',
  // TODO: Copy your PDF to `public/resume.pdf` and set this to 'resume.pdf' to enable direct download.
  resumeFileName: '',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mit-core-banking',
    role: 'Software Developer',
    company: 'Myanmar Information Technology (MIT)',
    domain: 'Financial Services · Core Banking',
    // TODO: Adjust the start month if needed
    period: 'Feb 2026 – Present · 10 mos',
    location: 'Myanmar',
    summary:
      'Contributing across backend services, relational data architecture, and Angular interfaces for mission-critical core banking software and financial reporting systems.',
    highlights: [
      'Migrated financial reporting workflows to a modernized Angular, Java, and JasperReports stack, improving report maintainability and delivery speed.',
      'Partitioned core banking database schemas in PostgreSQL to cleanly isolate domain modules and support scalable system evolution.',
      'Implemented flexible dynamic forms backed by PostgreSQL JSONB, enabling configurable form structures without disruptive schema alterations.',
      'Integrated object/file storage handling into core banking workflows for reliable document and attachment management.',
      'Delivered ongoing feature updates across core banking components and supported a 1-month handover sprint on a Flutter digital wallet application.',
    ],
    stack: [
      'JavaEE',
      'Spring Boot',
      'Angular',
      'TypeScript',
      'PostgreSQL (JSONB)',
      'MSSQL',
      'JasperReports',
      'Flutter',
    ],
    confidentialNote:
      'Source code and proprietary infrastructure details are omitted to protect client and banking system security.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'dynamic-form-jsonb',
    title: 'Dynamic Form Engine & Multi-Schema Architecture',
    category: 'Core Banking Platform',
    badge: 'Production · Confidential',
    isConfidential: true,
    summary:
      'Designed schema partitioning and PostgreSQL JSONB-powered dynamic forms for adaptable core banking workflows.',
    problem:
      'Core banking modules frequently require varied, evolving input fields across financial products. Traditional rigid table columns slowed down feature rollouts and made schema maintenance error-prone.',
    approach: [
      'Divided monolithic database structures into cleanly separated PostgreSQL schemas aligned with core banking domain boundaries.',
      'Leveraged PostgreSQL JSONB columns to store dynamic form definitions and user payloads while preserving transactional integrity.',
      'Paired backend Java validation and persistence logic with Angular reactive rendering patterns.',
    ],
    impact: [
      'Enabled configurable banking forms without repetitive DDL migrations for every product variation.',
      'Improved database clarity, modular ownership, and long-term maintainability across core services.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'JSONB', 'Schema Design'],
  },
  {
    id: 'reporting-migration',
    title: 'Financial Reporting Migration Suite',
    category: 'Financial Services',
    badge: 'Production · Confidential',
    isConfidential: true,
    summary:
      'Migrated legacy financial reporting workflows into a structured Angular, Java, and JasperReports pipeline.',
    problem:
      'Legacy reporting processes were tightly coupled and difficult to maintain or extend as banking reporting requirements grew.',
    approach: [
      'Built clean Angular parameter and report-trigger interfaces for operations and finance users.',
      'Developed Java backend services to aggregate financial datasets from relational stores and bind them into JasperReports templates.',
      'Verified output consistency against legacy reports to ensure zero data discrepancies in financial summaries.',
    ],
    impact: [
      'Delivered an independently maintainable reporting module with cleaner separation between UI, query logic, and report templates.',
      'Reduced friction when introducing new financial report formats.',
    ],
    stack: ['Angular', 'Java', 'JasperReports', 'PostgreSQL', 'MSSQL', 'REST APIs'],
  },
  {
    id: 'core-banking-storage',
    title: 'Core Banking Enhancements & Document Storage',
    category: 'Enterprise Systems',
    badge: 'Production · Confidential',
    isConfidential: true,
    summary:
      'Implemented core banking workflow updates, object-based file storage integration, and short-term Flutter wallet handover support.',
    problem:
      'Growing document attachments and evolving banking requirements demanded decoupled file handling and careful updates inside active production workflows.',
    approach: [
      'Integrated dedicated object/file storage workflows so binary documents remain decoupled from transactional relational tables.',
      'Modified and tested targeted core banking business flows while maintaining strict backward compatibility and security boundaries.',
      'Participated in a 1-month Flutter wallet handover sprint to keep mobile delivery on track.',
    ],
    impact: [
      'Kept relational database tables lean by offloading file payloads to dedicated storage services.',
      'Maintained reliable system behavior across interconnected financial modules.',
    ],
    stack: ['JavaEE', 'Spring Boot', 'Angular', 'Object Storage', 'Flutter'],
  },
  {
    id: 'react-portfolio',
    title: 'Engineering Portfolio (React & TypeScript)',
    category: 'Frontend Architecture',
    badge: 'Public · Open Source',
    isConfidential: false,
    summary:
      'A fast, accessible static portfolio built to learn and demonstrate modern React, TypeScript, and Tailwind CSS architecture.',
    problem:
      'Needed a lightweight, recruiter-friendly web presence that communicates enterprise core banking experience clearly while keeping NDA boundaries intact.',
    approach: [
      'Structured all profile, case study, skill, and credential data in strongly typed TypeScript modules separated from UI presentation.',
      'Built zero-flash Light/Dark theming with CSS custom variants, accessible modal dialogs, and responsive layouts without external UI library bloat.',
      'Configured automated CI/CD builds to GitHub Pages using Vite and GitHub Actions.',
    ],
    impact: [
      'Zero backend dependencies, instant static delivery, and clean one-file content updates via Git.',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'GitHub Actions'],
    repoUrl: PROFILE.portfolioRepoUrl,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend-data',
    title: 'Backend & Data Engineering',
    subtitle: 'Primary production experience in core banking',
    skills: [
      { name: 'Java (JavaEE & Spring Boot)', context: 'Production · Core Backend' },
      { name: 'PostgreSQL & JSONB', context: 'Production · Schema Design' },
      { name: 'Microsoft SQL Server', context: 'Production · Financial Data' },
      { name: 'RESTful API Design', context: 'Production · Service Integration' },
      { name: 'JasperReports', context: 'Production · Reporting Migration' },
    ],
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend & Cross-Platform',
    subtitle: 'Enterprise web UI and active React growth',
    skills: [
      { name: 'Angular & TypeScript', context: 'Production · Enterprise UI' },
      { name: 'React', context: 'Active Learning · Public Portfolio' },
      { name: 'HTML5, CSS3 & Tailwind CSS', context: 'Responsive UI & Design Systems' },
      { name: 'Flutter & Dart', context: 'Handover Experience · Mobile Wallet' },
    ],
  },
  {
    id: 'practices-tools',
    title: 'Engineering Practices',
    subtitle: 'How I approach production software',
    skills: [
      { name: 'Multi-Schema DB Partitioning', context: 'Modular Domain Isolation' },
      { name: 'Legacy System Migration', context: 'Incremental Modernization' },
      { name: 'Git & GitHub Actions', context: 'Version Control & CI/CD' },
      { name: 'Security-Minded Delivery', context: 'Financial Software Standards' },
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
    status: 'Completed',
    highlight:
      'UK Honours Computer Science degree focused on software engineering principles, algorithms, and systems development.',
  },
  {
    id: 'pearson-diploma',
    degree: 'Pearson Diploma in Computing (Software Engineering)',
    institution: 'Pearson',
    partnerOrLocation: 'Studied via Info Myanmar College',
    status: 'Completed',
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
