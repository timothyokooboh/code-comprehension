import type { Explainer } from '@code-comprehension/quiz-contract';
import { makeScene2D } from '@motion-canvas/2d';
import { all } from '@motion-canvas/core';
import { createCaption } from './caption';
import { createSceneVisual } from './scenes';
import type { ExplainerTheme } from './types.ts';
export { presentation } from './visuals';

export function createWalkthrough(data: Explainer, palette: ExplainerTheme, reducedMotion = false) {
  return makeScene2D(function* (view) {
    view.fill(palette.background);
    view.fontFamily(palette.font);
    for (const scene of data.scenes) {
      view.removeChildren();
      const visual = createSceneVisual(scene, data.codeEvidence, palette);
      view.add(visual.nodes);
      const caption = createCaption(palette);
      view.add(caption.node);
      for (const beat of scene.beats) {
        yield* all(
          caption.show(
            beat.text,
            beat.durationSeconds,
            reducedMotion,
            scene === data.scenes.at(-1) && beat === scene.beats.at(-1),
          ),
          visual.animate(beat, reducedMotion),
        );
      }
    }
  });
}
