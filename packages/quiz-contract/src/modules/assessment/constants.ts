export const assessmentPaths = {
  active: '/api/assessment',
  view: '/api/assessment/view',
  revise: '/api/assessment/revise',
} as const;

export const assessmentSourceKinds = {
  file: 'file',
  change: 'change',
  product: 'product',
} as const;
