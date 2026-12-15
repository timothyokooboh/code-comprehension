import type { z } from 'zod';
import type { recoverySchema } from './schemas.js';
import type { ReviewFeedback, ReviewSubmission } from '@code-comprehension/quiz-contract';
import type { createWrittenReview } from './state.js';

export type RecoveryData = z.infer<typeof recoverySchema>;

export type SavedReview = {
  sessionId: string;
  submission: ReviewSubmission | null;
  feedback: ReviewFeedback | null;
  jobNumber?: number;
  failed?: boolean;
  attemptId?: string;
  questionIds?: string[];
};

export type WrittenReview = ReturnType<typeof createWrittenReview>;
