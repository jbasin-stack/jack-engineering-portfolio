export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface HeroData {
  name: string;
  subtitle: string;
  narrative: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface SkillGroup {
  domain: string;
  skills: string[];
}

export interface ToolingGroup {
  category: string;
  items: string[];
}

export interface Course {
  code: string;
  name: string;
  descriptor: string;
}

export interface TimelineMilestone {
  date: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface ContactData {
  tagline: string;
  email: string;
  resumePath: string;
  socialLinks: SocialLink[];
}

export interface Project {
  id: string;
  title: string;
  brief: string;
  summary: string;
  thumbnail: string;
  images: string[];
  domain: string;
  techStack: string[];
  links: { label: string; url: string }[];
  featured: boolean;
  /** Shown as a badge for work that is still underway */
  status?: string;
  /** Short structured write-up shown in the project detail view */
  writeup?: ProjectWriteup;
}

export interface ProjectWriteup {
  what: string;
  why?: string;
  how?: string;
  problems?: string;
  learned?: string;
}

export interface Paper {
  id: string;
  title: string;
  descriptor: string;
  pdfPath: string;
}
