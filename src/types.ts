export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link: string;
  image: string;
}

export interface Achievement {
  year: string;
  title: string;
  description: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  tagline: string;
  image: string;
  bio: string;
  skills: Skill[];
  projects: Project[];
  achievements: Achievement[];
  contact: {
    email: string;
    phone: string;
    linkedin?: string;
    github?: string;
  };
}
