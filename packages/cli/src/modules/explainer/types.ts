import type { z } from 'zod';
import type { productExplainerPlanSchema } from './schemas.js';

export type ProductExplainerPlan = z.infer<typeof productExplainerPlanSchema>;
