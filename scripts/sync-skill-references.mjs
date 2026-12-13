import { references } from './constants.ts';
import { readFile, writeFile } from 'node:fs/promises';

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
