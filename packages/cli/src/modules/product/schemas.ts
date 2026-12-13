import {
  defaultProductQuestionCount,
  questionCountSchema,
  quizSchema,
} from '@code-comprehension/quiz-contract';
import { z } from 'zod';
import {
  architectureFocus,
  bankTracking,
  cacheFormatVersion,
  productScopeKinds,
} from './constants.js';

export const bankIdentifier = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const text = z.string().trim().min(1);

export const relativeSourcePath = text.regex(
  /^(?!\/|[A-Za-z]:)(?!.*\\)(?!.*(?:^|\/)\.\.(?:\/|$)).+$/,
);

const scopeFields = {
  name: text,
  description: text,
  sourcePatterns: z.array(relativeSourcePath).min(1),
  supportingFiles: z.array(relativeSourcePath),
};

const moduleScope = z.strictObject({ ...scopeFields, kind: z.literal(productScopeKinds.module) });

const architectureScope = z.strictObject({
  ...scopeFields,
  kind: z.literal(productScopeKinds.general),
  focus: z.literal(architectureFocus),
});

export const cachedScope = z.discriminatedUnion('kind', [
  moduleScope,
  architectureScope.extend({ focus: z.literal(architectureFocus).optional() }),
]);

export const bankSchema = z.strictObject({
  version: z.literal(1),
  id: bankIdentifier,
  scope: z.discriminatedUnion('kind', [moduleScope, architectureScope]),
  quiz: quizSchema,
});

export const cachedBankSchema = bankSchema.extend({
  version: z.literal(cacheFormatVersion),
  scope: cachedScope,
  sources: z
    .array(z.strictObject({ path: relativeSourcePath, hash: z.string().regex(/^[a-f0-9]{64}$/) }))
    .min(1),
});

export const configSchema = z.strictObject({
  version: z.literal(1),
  bankTracking: z.enum(bankTracking),
  questionsPerSession: questionCountSchema.default(defaultProductQuestionCount),
});

export const reviewSchema = z.strictObject({
  bankId: bankIdentifier,
  reviewToken: z.string().regex(/^[a-f0-9]{64}$/),
  confirmed: z.literal(true),
  reviewedFocus: z.literal(architectureFocus).optional(),
  references: z.array(
    z.strictObject({
      questionId: z.string().min(1),
      referenceIndex: z.number().int().nonnegative(),
      line: z.number().int().positive(),
      endLine: z.number().int().positive().optional(),
    }),
  ),
});
