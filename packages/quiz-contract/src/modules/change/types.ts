import type { z } from 'zod';
import type { changeComparisonSchema } from './schemas.ts';

export type ChangeComparison = z.infer<typeof changeComparisonSchema>;
