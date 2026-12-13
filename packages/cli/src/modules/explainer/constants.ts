import { explainerLimits } from '@code-comprehension/quiz-contract';

export const productExplainerIssues = {
  scope: 'product_explainer_scope',
  context: 'product_explainer_context',
  reference: 'product_explainer_reference',
} as const;

export const productExplainerStatuses = { prepared: 'prepared' } as const;

export const productExplainerFiles = {
  prefix: 'code-comprehension-product-explainer-',
  manifest: 'session.json',
  content: 'explainer.json',
  maximumManifestBytes: explainerLimits.inputBytes,
} as const;
