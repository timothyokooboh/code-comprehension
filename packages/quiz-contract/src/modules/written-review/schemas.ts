import { z } from 'zod';
import { sourceReferenceSchema, writtenQuestionSchema } from '../quiz/schemas.ts';
import {
  reviewJobStates,
  reviewLimits,
  reviewProtocolVersion,
  reviewStates,
  reviewVerdicts,
} from './constants.ts';

const identity = {
  protocolVersion: z.literal(reviewProtocolVersion),
  sessionId: z.uuid(),
  revision: z.uuid(),
  attemptId: z.uuid(),
  submissionId: z.uuid(),
};

const text = z.string().trim().min(1).max(reviewLimits.feedbackCharacters);
export const reviewIdentitySchema = z.strictObject(identity);

export const reviewSubmissionSchema = z.strictObject({
  ...identity,
  questionIds: z.array(z.string()).min(1),
  answers: z.record(z.string(), z.array(z.string().max(reviewLimits.answerCharacters)).min(1)),
});

export const writtenFeedbackSchema = z.strictObject({
  questionId: z.string().min(1),
  verdict: z.enum(reviewVerdicts),
  summary: text,
  understood: text,
  missing: text,
  references: z.array(sourceReferenceSchema).min(1),
});

// Job numbers order deliveries within one session. Only the HTTP bearer authenticates a reviewer.
const assignment = {
  sessionId: z.uuid(),
  jobNumber: z.int().positive(),
};

export const reviewFailureSchema = z.strictObject(assignment);

export const reviewResultSchema = z.strictObject({
  ...assignment,
  reviews: z.array(writtenFeedbackSchema).min(1),
});

export const reviewFeedbackSchema = z.strictObject({
  ...identity,
  reviews: z.array(writtenFeedbackSchema).min(1),
});

export const reviewRetakeSchema = z.strictObject({
  protocolVersion: z.literal(reviewProtocolVersion),
  sessionId: z.uuid(),
  revision: z.uuid(),
  attemptId: z.uuid(),
  nextAttemptId: z.uuid(),
  questionIds: z.array(z.string()).min(1),
});

export const reviewSnapshotSchema = z.strictObject({
  attemptId: z.uuid(),
  questionIds: z.array(z.string()),
  revision: z.uuid().optional(),
  status: z.enum(reviewStates),
  submission: reviewSubmissionSchema.nullable(),
  feedback: reviewFeedbackSchema.nullable(),
});

export const reviewSessionSchema = z.strictObject({
  protocolVersion: z.literal(reviewProtocolVersion),
  sessionId: z.uuid(),
  attemptId: z.uuid(),
  token: z.string().min(1),
  revision: z.uuid(),
});

export const reviewJobSchema = z.discriminatedUnion('status', [
  z.strictObject({ status: z.literal(reviewJobStates.timeout) }),
  z.strictObject({ status: z.literal(reviewJobStates.completed) }),
  z.strictObject({
    status: z.literal(reviewJobStates.submitted),
    ...assignment,
    answers: z.record(z.string(), z.array(z.string().max(reviewLimits.answerCharacters)).length(1)),
    questions: z.array(writtenQuestionSchema).min(1),
  }),
]);
