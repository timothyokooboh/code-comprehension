import type {
  activeAssessmentSchema,
  AssessmentSource,
  DisplayRequest,
  Quiz,
  RevisionInput,
} from '@code-comprehension/quiz-contract';
import type { z } from 'zod';
import type { createAssessmentState } from './state.js';

export type RevisionLoader = (source: AssessmentSource, input: RevisionInput) => Promise<Quiz>;

export type AssessmentSnapshot = z.infer<typeof activeAssessmentSchema>;

export type AssessmentLifecycle = {
  restored?: AssessmentSnapshot;
  persist?: (snapshot: AssessmentSnapshot) => void;
  validateDisplay?: (display: DisplayRequest) => void;
};

export type AssessmentState = ReturnType<typeof createAssessmentState>;
