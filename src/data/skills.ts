export type SkillLevel = 'learning' | 'familiar' | 'intermediate' | 'advanced';

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillLevelLabels: Record<SkillLevel, string> = {
  learning: 'Learning',
  familiar: 'Familiar',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export const skillLevelOrder: SkillLevel[] = [
  'learning',
  'familiar',
  'intermediate',
  'advanced',
];

const skillCategories: SkillCategory[] = [
  {
    title: 'Cloud & Infrastructure',
    skills: [
      { name: 'Linux', level: 'learning' },
      { name: 'Networking', level: 'learning' },
      { name: 'AWS', level: 'learning' },
      { name: 'Terraform (IaC)', level: 'learning' },
      { name: 'CI/CD', level: 'learning' },
      { name: 'Docker & Deployment', level: 'learning' },
    ],
  },
  {
    title: 'Development',
    skills: [
      { name: 'Git & GitHub', level: 'learning' },
    ],
  },
];

export default skillCategories;
