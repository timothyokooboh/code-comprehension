export const sceneKinds = { code: 'code', repair: 'repair', sampling: 'sampling' } as const;
export const repairStates = { before: 'before', after: 'after' } as const;
export const sceneVisualIssue = 'explainer_visual';
export const sceneVisualLimits = {
  codeLines: 6,
  codeCharacters: 160,
  items: 12,
  selected: 4,
} as const;
