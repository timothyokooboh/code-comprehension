/* eslint-disable @typescript-eslint/no-explicit-any -- These mutations deliberately create invalid schema inputs. */
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { explainerSchema } from '../../packages/quiz-contract/src/modules/explainer/schemas.js';

const fixture = JSON.parse(
  readFileSync(new URL('../fixtures/scene-library-explainer.json', import.meta.url), 'utf8'),
);

test('scene library accepts bounded declarative content without executable source', () => {
  expect(explainerSchema.safeParse(fixture).success).toBe(true);
});

test.each([
  [
    'out-of-range code reference',
    (data: any) => {
      data.scenes[0].visual.referenceIndex = 4;
    },
  ],
  [
    'highlight outside source',
    (data: any) => {
      data.scenes[0].beats[0].visual.line = 999;
    },
  ],
  [
    'oversized source excerpt',
    (data: any) => {
      data.scenes[0].references[0].endLine = 90;
    },
  ],
  [
    'wrong beat type',
    (data: any) => {
      data.scenes[0].beats[0].visual = { kind: 'repair', state: 'before', annotation: 'Wrong' };
    },
  ],
  [
    'missing beat state',
    (data: any) => {
      delete data.scenes[1].beats[0].visual;
    },
  ],
  [
    'unchanged repair line',
    (data: any) => {
      data.scenes[1].visual.changedLine = 1;
    },
  ],
  [
    'nonexistent repair line',
    (data: any) => {
      data.scenes[1].visual.changedLine = 6;
    },
  ],
  [
    'unknown selection',
    (data: any) => {
      data.scenes[2].beats[0].visual.selectedIds = ['unknown'];
    },
  ],
  [
    'duplicate selection',
    (data: any) => {
      data.scenes[2].beats[0].visual.selectedIds = ['q1', 'q1'];
    },
  ],
  [
    'duplicate bank items',
    (data: any) => {
      data.scenes[2].visual.items[1].id = 'q1';
    },
  ],
  [
    'diagram and visual conflict',
    (data: any) => {
      data.scenes[0].nodes = [{ id: 'extra', label: 'Extra' }];
    },
  ],
  [
    'executable payload',
    (data: any) => {
      data.scenes[0].visual.script = 'alert(1)';
    },
  ],
])('rejects %s with a field path', (_name, change) => {
  const input = structuredClone(fixture);
  change(input);
  const result = explainerSchema.safeParse(input);
  expect(result.success).toBe(false);

  if (!result.success) expect(result.error.issues[0]!.path[0]).toBe('scenes');
});
