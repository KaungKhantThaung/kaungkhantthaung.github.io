export type Theme = 'light' | 'dark';

export interface ProfileConfig {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  availability: string;
  location: string;
  aboutParagraphs: string[];
  /**
   * TODO: Replace placeholders below with your actual contact links before deploying.
   * For Resume PDF: drop your PDF file at `public/resume.pdf` and set `resumeFileName: 'resume.pdf'`.
   */
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeFileName: string;
  portfolioRepoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  domain: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  confidentialNote?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  badge: string;
  isConfidential: boolean;
  summary: string;
  problem: string;
  approach: string[];
  impact: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    context: string;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  partnerOrLocation?: string;
  status: string;
  highlight: string;
}
