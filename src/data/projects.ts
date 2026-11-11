export type ProjectCategory =
  | 'cloud'
  | 'devops'
  | 'fullstack'
  | 'mvp'
  | 'infrastructure';

export type ProjectStatus =
  | 'in_progress'
  | 'completed'
  | 'maintained'
  | 'archived';

export interface Project {
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  image?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  documentationUrl?: string;
  status: ProjectStatus;
  results?: string;
}

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  cloud: 'Cloud',
  devops: 'DevOps',
  fullstack: 'Full Stack',
  mvp: 'MVP',
  infrastructure: 'Infrastructure',
};

export const projectStatusLabels: Record<ProjectStatus, string> = {
  in_progress: 'In Progress',
  completed: 'Completed',
  maintained: 'Maintained',
  archived: 'Archived',
};

const projects: Project[] = [];

export default projects;
