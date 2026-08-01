export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  icon: string;
  description: string;
  yearsOfExperience: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  date: string;
  status: 'completed' | 'in-progress' | 'planned';
  image: string;
  imageAlt: string;
  featured: boolean;
  features?: string[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string[];
  technologies: string[];
  achievements: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  location: string;
  gpa?: string;
  achievements?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expirationDate?: string;
  credentialUrl: string;
  icon: string;
  status: 'current' | 'expired' | 'valid';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price: string;
  duration: string;
  features: string[];
}

export interface Contact {
  name: string;
  email: string;
  subject: string;
  message: string;
  source: 'web' | 'form';
}

export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    location: string;
    bio: string;
    photo: string;
    github: string;
    linkedin: string;
    twitter?: string;
    email: string;
    phone: string;
    phone2?: string;
    availability: string;
    cvUrl?: string;
  };
  skills: Skill[];
  softSkills: string[];
  languages: { language: string; level: string; description?: string }[];
  professionalObjective: string;
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  services: Service[];
  socialLinks: {
    github: string;
    linkedin: string;
    twitter?: string;
    email: string;
  };
}