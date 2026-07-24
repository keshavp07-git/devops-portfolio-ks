export interface Project {
  id: string;
  title: string;
  githubUrl: string;
  date: string;
  summary: string;
  impactMetrics: string[];
  highlights: string[];
  techStack: string[];
  architectureDiagramId: string;
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: { name: string; level?: 'Advanced' | 'Proficient' | 'Pursuing'; highlight?: boolean }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  status?: string;
  verifyUrl: string;
  badgeColor: string;
  skillsCovered: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  type: 'service' | 'database' | 'tool' | 'gateway' | 'cloud' | 'pipeline';
  description: string;
  tech: string;
  x: number;
  y: number;
}

export interface ArchitectureConnection {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureDiagram {
  id: string;
  title: string;
  subtitle: string;
  nodes: ArchitectureNode[];
  connections: ArchitectureConnection[];
}
