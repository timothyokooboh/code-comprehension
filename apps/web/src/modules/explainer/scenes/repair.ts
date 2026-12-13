import { repairStates, sceneKinds, type ExplainerScene } from '@code-comprehension/quiz-contract';
import { Txt } from '@motion-canvas/2d';
import { waitFor } from '@motion-canvas/core';
import type { ExplainerTheme } from '../types.ts';
import { type SceneBeat } from '../types.ts';
import { createEditor } from './panel';

export function createRepairScene(scene: ExplainerScene, palette: ExplainerTheme) {
  if (scene.visual?.kind !== sceneKinds.repair) throw new TypeError('Expected repair scene');
  const visual = scene.visual;
  const count = Math.max(visual.before.length, visual.after.length);
  const { panel, rows, annotation } = createEditor(visual.label, Array(count).fill(''), palette);
  const status = new Txt({
    x: 425,
    y: -120,
    width: 235,
    fontSize: palette.statusSize,
    textWrap: true,
    fill: palette.muted,
  });

  function* animate(beat: SceneBeat) {
    if (beat.visual?.kind !== sceneKinds.repair) return;
    const repaired = beat.visual.state === repairStates.after;
    const lines = repaired ? visual.after : visual.before;
    rows.forEach((row, index) => {
      row.findFirst((node): node is Txt => node instanceof Txt)!.text(lines[index] ?? '');
      row.fill(
        index === visual.changedLine - 1
          ? repaired
            ? palette.active
            : palette.secondary
          : palette.paper,
      );
    });
    status.text(repaired ? visual.afterLabel : visual.beforeLabel);
    annotation.text(beat.visual.annotation);
    yield* waitFor(beat.durationSeconds);
  }

  return { nodes: [panel, status, annotation], animate };
}
