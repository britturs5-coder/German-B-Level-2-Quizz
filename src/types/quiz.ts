export interface QuizQuestion {
  id: string;
  germanWord: string;
  correctAnswer: string;
  options: string[];
  category: 'noun' | 'adjective' | 'adverb' | 'modalverb' | 'regularverb' | 'irregularverb';
}

export interface QuizResult {
  level: 'a1' | 'a2';
  score: number;
  total_questions: number;
  completed_at?: string;
}
