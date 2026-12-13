import { z } from 'zod';
import { evidenceLimits, evidenceStates } from './constants.ts';

export const sourceReferenceSchema = z
  .strictObject({
    path: z.string().trim().min(1),
    line: z.number().int().positive().optional(),
    endLine: z.number().int().positive().optional(),
    description: z.string().trim().min(1).max(160).optional(),
  })
  .refine(
    (value) =>
      value.endLine === undefined || (value.line !== undefined && value.endLine >= value.line),
    { path: ['endLine'] },
  );

export const codeEvidenceSchema = z.strictObject({
  key: z.string(),
  status: z.enum(evidenceStates),
  capturedAt: z.iso.datetime(),
  commit: z
    .string()
    .regex(/^[a-f0-9]{40,64}$/)
    .optional(),
  startLine: z.number().int().positive().optional(),
  lines: z.array(z.string()).max(evidenceLimits.lines).optional(),
  truncated: z.boolean().optional(),
  githubUrl: z
    .string()
    .regex(
      /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/blob\/[a-f0-9]{40,64}\/.+#L\d+(?:-L\d+)?$/,
    )
    .optional(),
});

export const evidenceListSchema = z.array(codeEvidenceSchema).max(evidenceLimits.references);
