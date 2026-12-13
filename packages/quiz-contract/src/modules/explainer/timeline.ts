import type { Explainer, ExplainerScene } from './types.ts';

function sceneDuration(scene: ExplainerScene) {
  return scene.beats.reduce((total, beat) => total + beat.durationSeconds, 0);
}

export function explainerDuration(explainer: Explainer) {
  return explainer.scenes.reduce((total, scene) => total + sceneDuration(scene), 0);
}

export function explainerChapters(explainer: Explainer) {
  let start = 0;

  return explainer.scenes.map((scene) => {
    const chapter = { scene, start };
    start += sceneDuration(scene);

    return chapter;
  });
}
