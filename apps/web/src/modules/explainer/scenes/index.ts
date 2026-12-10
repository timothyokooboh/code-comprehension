import { sceneKinds, type Explainer, type ExplainerScene } from '@code-comprehension/quiz-contract';
import type { ExplainerTheme } from '../types.ts';
import { createCodeScene } from './code';
import { createDiagramScene } from './diagram';
import { createRepairScene } from './repair';
import { createSamplingScene } from './sampling';

export function createSceneVisual(
  scene: ExplainerScene,
  evidence: Explainer['codeEvidence'],
  palette: ExplainerTheme,
) {
  switch (scene.visual?.kind) {
    case sceneKinds.code:
      return createCodeScene(scene, evidence, palette);
    case sceneKinds.repair:
      return createRepairScene(scene, palette);
    case sceneKinds.sampling:
      return createSamplingScene(scene, palette);
    default:
      return createDiagramScene(scene, palette);
  }
}
