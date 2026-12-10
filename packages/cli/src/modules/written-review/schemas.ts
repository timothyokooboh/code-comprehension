import { z } from 'zod';
import {
  activeAssessmentSchema,
  reviewSubmissionSchema,
  reviewFeedbackSchema,
  runtimeLoopbackHost,
} from '@code-comprehension/quiz-contract';
export const recoveryDirectoryIdSchema = z.uuid();
export const recoverySchema = z.strictObject({
  attemptId: z.uuid().optional(),
  questionIds: z.array(z.string()).optional(),
  version: z.literal(1),
  sessionId: z.uuid(),
  expiresAt: z.number().int().positive(),
  url: z
    .string()
    .url()
    .refine((value) => {
      const url = new URL(value);
      return (
        url.protocol === 'http:' &&
        url.hostname === runtimeLoopbackHost &&
        Boolean(url.port) &&
        url.pathname === '/' &&
        !url.username &&
        !url.password &&
        !url.search &&
        !url.hash
      );
    }),
  token: z.string().min(1),
  browserToken: z.string().min(1),
  assessment: activeAssessmentSchema,
  submission: reviewSubmissionSchema.nullable(),
  feedback: reviewFeedbackSchema.nullable(),
  failed: z.boolean().default(false),
});
export type RecoveryData = z.infer<typeof recoverySchema>;
