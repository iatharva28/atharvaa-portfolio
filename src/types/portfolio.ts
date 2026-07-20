import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location?: string;
  technologies: string[];
  achievements: string[];
  metrics?: { label: string; value: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details?: string;
  coursework?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  credentialUrl?: string;
  year?: string;
}

export interface Achievement {
  title: string;
  description: string;
  icon: LucideIcon;
  metric?: string;
}

export interface Project {
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  impact: string;
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  caseStudyUrl?: string;
  featured?: boolean;
}

export interface FeaturedProject {
  title: string;
  tagline: string;
  problem: string;
  architecture: string;
  solution: string;
  technologies: string[];
  impact: string[];
  videoUrl?: string;
}
