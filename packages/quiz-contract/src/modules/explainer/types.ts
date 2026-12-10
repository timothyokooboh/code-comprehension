import type { z } from 'zod';
import type { explainerSchema } from './schemas.ts';
export type Explainer = z.infer<typeof explainerSchema>;
export type ExplainerScene = Explainer['scenes'][number];
