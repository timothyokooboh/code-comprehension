import type { z } from 'zod';
import type { reviewErrors } from './constants.ts';
import type {
  reviewFeedbackSchema,
  reviewRetakeSchema,
  reviewSessionSchema,
  reviewSnapshotSchema,
  reviewSubmissionSchema,
  writtenFeedbackSchema,
} from './schemas.ts';

export type ReviewErrorCode = (typeof reviewErrors)[keyof typeof reviewErrors];

export type ReviewRetake = z.infer<typeof reviewRetakeSchema>;

export type ReviewSubmission = z.infer<typeof reviewSubmissionSchema>;

export type ReviewFeedback = z.infer<typeof reviewFeedbackSchema>;

export type WrittenFeedback = z.infer<typeof writtenFeedbackSchema>;

export type ReviewSnapshot = z.infer<typeof reviewSnapshotSchema>;

export type ReviewSession = z.infer<typeof reviewSessionSchema>;
