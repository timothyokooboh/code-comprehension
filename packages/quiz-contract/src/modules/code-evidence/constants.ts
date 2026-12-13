export const evidenceStates = {
  available: 'available',
  unavailable: 'unavailable',
} as const;

export const evidenceLimits = {
  references: 200,
  lines: 46,
  characters: 12000,
  contextLines: 3,
  focusLines: 40,
} as const;
