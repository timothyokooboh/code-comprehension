import { changeComparisonSchema } from '@code-comprehension/quiz-contract';
import { z } from 'zod';
import { sessionVersion } from './constants.js';

export const manifestSchema = z.strictObject({
  capturedAt: z.iso.datetime().optional(),
  version: z.literal(sessionVersion),
  repo: z.string().min(1),
  baselineOverride: z.string().optional(),
  comparison: changeComparisonSchema,
  fingerprint: z.string().regex(/^[a-f0-9]{64}$/),
});
