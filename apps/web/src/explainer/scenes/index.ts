import { sceneKinds, type Explainer, type ExplainerScene } from '@code-comprehension/quiz-contract';
import { createDiagramScene } from './diagram';
import { createCodeScene } from './code';
import { createRepairScene } from './repair';
import { createSamplingScene } from './sampling';

export function createSceneVisual(scene: ExplainerScene, evidence: Explainer['codeEvidence']) {
  switch (scene.visual?.kind) {
    case sceneKinds.code: return createCodeScene(scene, evidence);
    case sceneKinds.repair: return createRepairScene(scene);
    case sceneKinds.sampling: return createSamplingScene(scene);
    default: return createDiagramScene(scene);
  }
}
