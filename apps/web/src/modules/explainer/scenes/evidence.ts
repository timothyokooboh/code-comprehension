import {
  sceneKinds,
  evidenceKey,
  evidenceStates,
  sceneVisualLimits,
  type Explainer,
  type ExplainerScene,
} from '@code-comprehension/quiz-contract';

export function sceneCodeLines(scene: ExplainerScene, evidence: Explainer['codeEvidence']) {
  if (scene.visual?.kind !== sceneKinds.code) return undefined;
  const reference = scene.references[scene.visual.referenceIndex]!;
  const captured = evidence?.find((item) => item.key === evidenceKey(reference));

  if (captured?.status !== evidenceStates.available || !captured.startLine || !captured.lines)
    return undefined;
  const start = reference.line! - captured.startLine;
  const count = reference.endLine! - reference.line! + 1;

  if (start < 0 || start + count > captured.lines.length) return undefined;

  return captured.lines.slice(start, start + count).map((text, index) => ({
    line: reference.line! + index,
    text:
      text.length > sceneVisualLimits.codeCharacters
        ? `${text.slice(0, sceneVisualLimits.codeCharacters - 1)}…`
        : text,
  }));
}
