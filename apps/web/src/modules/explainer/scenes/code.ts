import { sceneKinds, type Explainer, type ExplainerScene } from '@code-comprehension/quiz-contract';
import { waitFor } from '@motion-canvas/core';
import { explainerMessages as copy } from '../../../shared/locales/explainer.en.ts';
import type { ExplainerTheme } from '../types.ts';
import { type SceneBeat } from '../types.ts';
import { sceneCodeLines } from './evidence';
import { createEditor } from './panel';

export function createCodeScene(
  scene: ExplainerScene,
  evidence: Explainer['codeEvidence'],
  palette: ExplainerTheme,
) {
  if (scene.visual?.kind !== sceneKinds.code) throw new TypeError('Expected code scene');
  const reference = scene.references[scene.visual.referenceIndex]!;
  const lines = sceneCodeLines(scene, evidence);
  const { panel, rows, annotation } = createEditor(
    reference.path,
    lines?.map((line) => `${line.line}  ${line.text}`) ?? [copy.codeUnavailable],
    palette,
  );

  function* animate(beat: SceneBeat) {
    if (beat.visual?.kind !== sceneKinds.code) return;
    const state = beat.visual;
    rows.forEach((row, index) =>
      row.fill(lines?.[index]?.line === state.line ? palette.active : palette.paper),
    );
    annotation.text(beat.visual.annotation);
    yield* waitFor(beat.durationSeconds);
  }

  return { nodes: [panel, annotation], animate };
}
