export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  technologies: string[];
}