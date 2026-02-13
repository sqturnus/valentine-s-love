
export enum AppStage {
  TERMINAL = 'TERMINAL',
  TIMELINE = 'TIMELINE',
  QUIZ = 'QUIZ',
  FINAL = 'FINAL'
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  funFact: string;
}
