import { sceneVisualIssue } from './visuals/constants.ts';
export const explainerPath = '/api/explainer';
export const explainerRoute = '/explainer';
export const explainerLimits = {
  durationSeconds: 180,
  companionWords: 500,
  inputBytes: 256 * 1024,
  scenes: 24,
  beats: 3,
  nodes: 4,
  edges: 6,
} as const;
export const explainerIssueCodes = {
  visual: sceneVisualIssue,
  duration: 'explainer_duration',
  words: 'explainer_words',
  reference: 'explainer_reference',
  demo: 'explainer_demo',
  flow: 'explainer_flow',
  comparison: 'explainer_comparison',
} as const;
