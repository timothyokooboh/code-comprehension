import type { SourceReference } from './types.ts';

export const evidenceKey = (reference: SourceReference) =>
  JSON.stringify([reference.path, reference.line ?? null, reference.endLine ?? null]);
