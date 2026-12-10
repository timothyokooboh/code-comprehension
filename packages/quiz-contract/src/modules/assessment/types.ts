import type { z } from 'zod';
import type {
  assessmentSourceSchema,
  displayRequestSchema,
  productSelectionSchema,
  revisionInputSchema,
} from './schemas.ts';

export type ProductSelectionOptions = z.infer<typeof productSelectionSchema>;

export type AssessmentSource = z.infer<typeof assessmentSourceSchema>;

export type RevisionInput = z.infer<typeof revisionInputSchema>;

export type DisplayRequest = z.infer<typeof displayRequestSchema>;
