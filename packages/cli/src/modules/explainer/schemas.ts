import { explainerSchema } from '@code-comprehension/quiz-contract';
import { z } from 'zod';
import { productScopeKinds } from '../product/constants.js';
import { bankSchema, relativeSourcePath } from '../product/schemas.js';
import { productExplainerIssues } from './product/constants.js';
export const productExplainerPlanSchema = z
  .strictObject({
    scopes: z.array(bankSchema.shape.scope).min(1).max(12),
  })
  .superRefine(({ scopes }, context) => {
    if (
      (scopes.some((scope) => scope.kind === productScopeKinds.general) && scopes.length !== 1) ||
      new Set(scopes.map((scope) => scope.name.toLowerCase())).size !== scopes.length
    ) {
      context.addIssue({
        code: 'custom',
        path: ['scopes'],
        params: { reason: productExplainerIssues.scope },
      });
    }
  });
export const productExplainerManifestSchema = z.strictObject({
  version: z.literal(1),
  repo: z.string().min(1),
  plan: productExplainerPlanSchema,
  snapshot: explainerSchema.shape.snapshot,
  sources: z
    .array(
      z.strictObject({
        path: relativeSourcePath,
        hash: z.string().regex(/^[a-f0-9]{64}$/),
      }),
    )
    .min(1),
});
