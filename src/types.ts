export type TopicCategory =
  | 'all'
  | 'ai'
  | 'linux'
  | 'windows'
  | 'virtualization'
  | 'hardware'
  | 'programming'
  | 'homelab';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CodeBlock {
  language: string;
  code: string;
  filename?: string;
  description?: string;
}

export interface Callout {
  type: 'tip' | 'warning' | 'arch' | 'note';
  title: string;
  content: string;
}

export interface TutorialStep {
  id: string;
  title: string;
  durationMinutes: number;
  content: string;
  code?: CodeBlock;
  callout?: Callout;
  terminalCommand?: string;
  keyTakeaways?: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Tutorial {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: TopicCategory;
  categoryLabel: string;
  difficulty: Difficulty;
  readTimeMinutes: number;
  updatedDate: string;
  heroImage: string;
  prerequisites: string[];
  tags: string[];
  overview: string;
  steps: TutorialStep[];
  quiz: QuizQuestion[];
}

export interface CheatsheetCommand {
  id: string;
  category: 'Docker' | 'Linux' | 'Windows WSL' | 'Git' | 'Ollama AI' | 'Systemd';
  command: string;
  description: string;
  example?: string;
  tags: string[];
}

export interface MotherboardHotspot {
  id: string;
  title: string;
  xPercent: number;
  yPercent: number;
  badge: string;
  shortDesc: string;
  fullSpecs: string;
  bestPractice: string;
  commonMistake: string;
  interfaceStandard: string;
}

export interface VirtualizationModel {
  id: string;
  title: string;
  subtitle: string;
  layers: { name: string; role: string; color: string }[];
  overheadRating: 'Near Zero (<1%)' | 'Minimal (1-3%)' | 'Moderate (5-10%)' | 'Heavy (15-25%)';
  bootTime: string;
  isolationLevel: string;
  bestFor: string;
  pros: string[];
  cons: string[];
}
