export interface Experiment {
  id: string;
  number: number;
  title: string;
  aim: string;
  description: string;
  code: string;
  packages: string[];
  outputType: 'report' | 'certificate' | 'text' | 'table' | 'figures' | 'math' | 'theorem' | 'tree' | 'algorithm';
}

export interface VivaQuestion {
  id: number;
  question: string;
  answer: string;
  category: 'basics' | 'packages' | 'equations' | 'tables-figures' | 'algorithms-tikz' | 'environments';
}

export interface CheatCommand {
  command: string;
  description: string;
  category: 'document-structure' | 'text-formatting' | 'mathematics' | 'graphics-tables' | 'packages' | 'citations';
}
