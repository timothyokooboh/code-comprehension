import type { z } from 'zod';
import type { recoverySchema } from './schemas.js';
export type RecoveryData = z.infer<typeof recoverySchema>;
