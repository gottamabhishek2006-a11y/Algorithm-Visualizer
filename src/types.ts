// src/types.ts

export interface Step {
  line: number;
  snapshot: any;
  vars?: Record<string, any>;
  event?: string;
  note?: string;
}

export interface Algorithm {
  id: string;
  name: string;
  pseudocode: string[];
  timeComplexity: string;
  spaceComplexity: string;
  js: string;
  python: string;
}