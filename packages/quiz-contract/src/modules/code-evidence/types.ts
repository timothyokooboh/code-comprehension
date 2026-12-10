import type { z } from 'zod';
import type { codeEvidenceSchema, sourceReferenceSchema } from './schemas.ts';

export type SourceReference = z.infer<typeof sourceReferenceSchema>;

export type CodeEvidence = z.infer<typeof codeEvidenceSchema>;
