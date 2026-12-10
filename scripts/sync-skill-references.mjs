import { readFile, writeFile } from 'node:fs/promises';

const references = [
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
for (const reference of references) {
  const source = `docs/agents/${reference.source}.md`;
  const content = await readFile(new URL(`../${source}`, import.meta.url), 'utf8');
  const header = `<!-- Generated from ${source} by scripts/sync-skill-references.mjs. -->\n\n`;
  for (const skill of reference.skills) {
    await writeFile(
      new URL(`../skills/${skill}/references/${reference.name}.md`, import.meta.url),
      header + content,
    );
  }
}
