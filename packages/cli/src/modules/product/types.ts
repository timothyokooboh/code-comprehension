import type { z } from 'zod';
import type { bankSchema, cachedBankSchema, cachedScope, configSchema } from './schemas.js';
export type ProductBank = z.infer<typeof bankSchema>;
export type CachedProductBank = z.infer<typeof cachedBankSchema>;
export type ProductSourceScope = Pick<ProductBank, 'quiz'> & { scope: z.infer<typeof cachedScope> };
export type ProductConfig = z.infer<typeof configSchema>;
