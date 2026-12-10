import { z } from 'zod';
import {
  defaultProductQuestionCount,
  questionCountSchema,
  quizSchema,
} from '@code-comprehension/quiz-contract';

export const bankIdentifier = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const text = z.string().trim().min(1);
export const relativeSourcePath = text.regex(
  /^(?!\/|[A-Za-z]:)(?!.*\\)(?!.*(?:^|\/)\.\.(?:\/|$)).+$/,
);
export const productScopeKinds = { module: 'module', general: 'general' } as const;
export const architectureFocus = 'system_architecture_v1' as const;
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
// Older caches remain readable so an agent can review their meaning before reuse.
const cachedScope = z.discriminatedUnion('kind', [
  moduleScope,
  architectureScope.extend({ focus: z.literal(architectureFocus).optional() }),
]);
export const bankSchema = z.strictObject({
  version: z.literal(1),
  id: bankIdentifier,
  scope: z.discriminatedUnion('kind', [moduleScope, architectureScope]),
  quiz: quizSchema,
});
export type ProductBank = z.infer<typeof bankSchema>;
export const cacheFormatVersion = 2;
export const cachedBankSchema = bankSchema.extend({
  version: z.literal(cacheFormatVersion),
  scope: cachedScope,
  sources: z
    .array(z.strictObject({ path: relativeSourcePath, hash: z.string().regex(/^[a-f0-9]{64}$/) }))
    .min(1),
});

export type CachedProductBank = z.infer<typeof cachedBankSchema>;
export type ProductSourceScope = Pick<ProductBank, 'quiz'> & { scope: z.infer<typeof cachedScope> };

export const bankTracking = { git: 'git', local: 'local' } as const;
export const productStatuses = {
  setupRequired: 'setup_required',
  ready: 'ready',
  valid: 'valid',
  saved: 'saved',
} as const;
export const configSchema = z.strictObject({
  version: z.literal(1),
  bankTracking: z.enum(bankTracking),
  questionsPerSession: questionCountSchema.default(defaultProductQuestionCount),
});
export type ProductConfig = z.infer<typeof configSchema>;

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
