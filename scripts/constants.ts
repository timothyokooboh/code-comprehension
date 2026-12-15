import { fileURLToPath } from 'node:url';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));
export const output = new URL('../packages/cli/dist/', import.meta.url);

export const references = [
  {
    source: 'skill-safety',
    name: 'safety',
    skills: ['change-quiz', 'change-explainer', 'product-quiz', 'product-explainer'],
  },
  {
    source: 'editorial-pass',
    name: 'editorial-pass',
    skills: ['change-quiz', 'change-explainer', 'product-quiz', 'product-explainer'],
  },
  {
    source: 'runtime-bootstrap',
    name: 'runtime-bootstrap',
    skills: ['change-quiz', 'change-explainer', 'product-quiz', 'product-explainer'],
  },
  ...['generation', 'revisions', 'written-review'].map((name) => ({
    source: `quiz-${name}`,
    name,
    skills: ['change-quiz', 'product-quiz'],
  })),
  {
    source: 'change-evidence',
    name: 'change-evidence',
    skills: ['change-quiz', 'change-explainer'],
  },
  {
    source: 'product-scopes',
    name: 'product-scopes',
    skills: ['product-quiz', 'product-explainer'],
  },
  {
    source: 'architecture-evidence',
    name: 'architecture-evidence',
    skills: ['product-quiz', 'product-explainer'],
  },
  {
    source: 'explainer-presentation',
    name: 'presentation',
    skills: ['change-explainer', 'product-explainer'],
  },
];
