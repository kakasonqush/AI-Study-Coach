
export interface QuizQuestion {
  question: string;
  type: 'multiple-choice' | 'short-answer';
  options?: string[];
  answer: string;
  explanation: string;
}

export interface StudyCoachResponse {
  explanation: string;
  keyPoints: string[];
  quiz: QuizQuestion[];
  motivation: string;
}

export interface AppState {
  notes: string;
  studyData: StudyCoachResponse | null;
  isLoading: boolean;
  error: string | null;
}
