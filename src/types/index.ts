export type ProjectStatus = "completed" | "in-progress" | "updated";

export interface Project {
  id: string;
  name: string;
  category: string;
  technologies: string[];
  year: number;
  status: ProjectStatus;
  featured: boolean;
  description: string;
  features: string[];
  challenge: string;
  solution: string;
  liveUrl: string;
  image: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  description: string;
  credential: string;
  image: string;
  pdf: string;
}

export interface SkillItem {
  name: string;
  percentage: number;
}

export type SkillIconKey =
  | "frontend"
  | "networking"
  | "arduino"
  | "tools";

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIconKey;
  items: SkillItem[];
}

export interface ContactChannel {
  id: string;
  label: string;
  description: string;
  value: string;
  href: string | null;
  actionLabel: string;
  copyValue: string;
  available: boolean;
}
