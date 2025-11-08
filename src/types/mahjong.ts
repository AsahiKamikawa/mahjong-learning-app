export interface MahjongQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hanValue: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  selectedQuestions: MahjongQuestion[];
  userAnswers: (number | null)[];
  incorrectQuestions: number[];
  isComplete: boolean;
}
