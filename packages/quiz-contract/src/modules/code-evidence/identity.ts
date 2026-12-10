import type { SourceReference } from './schemas.ts';

export const evidenceKey = (reference: SourceReference) =>
  JSON.stringify([reference.path, reference.line ?? null, reference.endLine ?? null]);
