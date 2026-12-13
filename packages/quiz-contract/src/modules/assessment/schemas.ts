import { z } from 'zod';
import { questionCountSchema, questionFormatSchema, quizSchema } from '../quiz/schemas.ts';
import { assessmentSourceKinds } from './constants.ts';

const productSelectionShape = {
  questionsPerSession: questionCountSchema.optional(),
  format: questionFormatSchema.optional(),
  writtenCount: questionCountSchema.optional(),
};

export const productSelectionSchema = z.strictObject(productSelectionShape);

export const assessmentSourceSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal(assessmentSourceKinds.file),
    repo: z.string().min(1).optional(),
  }),
  z.strictObject({ kind: z.literal(assessmentSourceKinds.change), directory: z.string().min(1) }),
  z.strictObject({
    kind: z.literal(assessmentSourceKinds.product),
    repo: z.string().min(1),
    bankIds: z.array(z.string().min(1)).min(1),
    ...productSelectionShape,
  }),
]);

export const revisionInputSchema = z.union([
  z.strictObject({ quizPath: z.string().min(1) }),
  z.strictObject({ bankIds: z.array(z.string().min(1)).min(1), ...productSelectionShape }),
]);

export const revisionRequestSchema = z.strictObject({
  revision: z.uuid(),
  displayToken: z.uuid().nullable(),
  input: revisionInputSchema,
});

export const displayRequestSchema = z.strictObject({
  revision: z.uuid(),
  attemptId: z.uuid().optional(),
  questionIds: z.array(z.string().min(1)).min(1),
});

export const activeAssessmentSchema = z.strictObject({
  revision: z.uuid(),
  displayToken: z.uuid().nullable(),
  source: assessmentSourceSchema,
  displayed: z.array(
    z.strictObject({ number: z.number().int().positive(), id: z.string().min(1) }),
  ),
  quiz: quizSchema.nullable(),
});
