import type { quizLoadErrorCodes } from './api/quiz-errors.ts';
import type { Quiz } from '@code-comprehension/quiz-contract';
import type { quizLoadStates } from './composables/useQuizLoader.ts';

export type QuizLoadErrorCode = (typeof quizLoadErrorCodes)[keyof typeof quizLoadErrorCodes];

export type Attempt = {
  questionIds: string[];
  answers: Map<string, string[]>;
  submitted: boolean;
  attemptId?: string;
};

export type LoadState =
  | { status: typeof quizLoadStates.loading }
  | { status: typeof quizLoadStates.loaded; quiz: Quiz | null }
  | { status: typeof quizLoadStates.failed; errorCode: QuizLoadErrorCode };
