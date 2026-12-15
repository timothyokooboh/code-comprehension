import { readFile } from 'node:fs/promises';
import { test, expect } from 'vitest';

const skills = ['change-quiz', 'product-quiz', 'change-explainer', 'product-explainer'];

test.each(skills)('%s ships the shared safety rules and pinned runtime command', async (skill) => {
  const read = (file: string) => readFile('skills/' + skill + '/' + file, 'utf8');
  const [instructions, policy, bootstrap, source, command] = await Promise.all([
    read('SKILL.md'),
    read('references/safety.md'),
    read('references/runtime-bootstrap.md'),
    readFile('docs/agents/skill-safety.md', 'utf8'),
    readFile('docs/agents/runtime-bootstrap.md', 'utf8'),
  ]);

  expect(instructions).toContain('references/safety.md');
  expect(policy).toContain(source);
  expect(bootstrap).toContain(command);
  expect(bootstrap).toMatch(
    /^npx --ignore-scripts --package=@inspiretim_24\/code-comprehension@\d+\.\d+\.\d+ code-comprehension$/m,
  );
  expect(bootstrap).not.toContain('--yes');
});

test.each(['change-quiz', 'product-quiz'])('%s uses public review metadata', async (skill) => {
  const references = await Promise.all(
    ['runtime', 'written-review'].map((name) =>
      readFile('skills/' + skill + '/references/' + name + '.md', 'utf8'),
    ),
  );
  const workflow = references.join('\n');

  expect(workflow).toContain('--wait-review SESSION_ID');
  expect(workflow).toContain('jobNumber');
  expect(workflow).not.toMatch(/leaseId|SESSION_FILE/);
});
