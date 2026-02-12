/**
 * Tipos base para el sistema de currículums
 */

export type TemplateCategory = 'professional' | 'creative' | 'minimalist' | 'modern';

export type TemplateLayout = 'single-column' | 'two-column' | 'three-column';

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  title?: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  photo?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  location?: string;
  description: string;
  achievements?: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  location?: string;
  grade?: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category?: string;
}

export interface Language {
  id: string;
  name: string;
  level: 'basic' | 'intermediate' | 'advanced' | 'native';
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  startDate?: string;
  endDate?: string;
  technologies?: string[];
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

export interface Metadata {
  createdAt: string;
  updatedAt: string;
  version: string;
}

export interface CVData {
  id: string;
  templateId: string;
  personalInfo: PersonalInfo;
  summary?: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  certifications?: Certification[];
  projects?: Project[];
  customSections?: CustomSection[];
  metadata: Metadata;
}
