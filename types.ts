import { type FC, type SVGProps } from 'react';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Example {
  title: string;
  description: string;
  diagram: FC;
}

export interface CoreConcept {
  concept: string;
  explanation: string;
  formula?: string;
}

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  Icon: FC<SVGProps<SVGSVGElement>>;
  introduction: string;
  coreConcepts: CoreConcept[];
  examples: Example[];
  knowledgeChecks: QuizQuestion[];
  keyTakeaway: string;
  quiz: QuizQuestion[];
}