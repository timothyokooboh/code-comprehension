import { z } from 'zod';
import { changeComparisonSchema } from '../change/schemas.ts';
import { evidenceListSchema, sourceReferenceSchema } from '../code-evidence/schemas.ts';
import { assessmentTypes } from '../quiz/constants.ts';
import { explainerIssueCodes, explainerLimits } from './constants.ts';
import type { SourceReference } from '../code-evidence/types.ts';
import { repairStates, sceneKinds, sceneVisualLimits } from './visuals/constants.ts';
import type { BeatVisual, SceneVisual } from './visuals/types.ts';
const label = z.string().trim().min(1).max(60);
const visualIdentifier = z
  .string()
  .min(1)
  .max(64)
  .regex(/^[a-zA-Z0-9_-]+$/);
export const codeLines = z
  .array(z.string().max(sceneVisualLimits.codeCharacters))
  .min(1)
  .max(sceneVisualLimits.codeLines);
export const sceneVisualSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal(sceneKinds.code), referenceIndex: z.number().int().min(0) }),
  z.strictObject({
    kind: z.literal(sceneKinds.repair),
    label,
    before: codeLines,
    after: codeLines,
    changedLine: z.number().int().min(1).max(sceneVisualLimits.codeLines),
    beforeLabel: label,
    afterLabel: label,
  }),
  z.strictObject({
    kind: z.literal(sceneKinds.sampling),
    bankLabel: label,
    selectionLabel: label,
    items: z
      .array(z.strictObject({ id: visualIdentifier, label: label.max(16) }))
      .min(1)
      .max(sceneVisualLimits.items),
  }),
]);
export const beatVisualSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal(sceneKinds.code),
    line: z.number().int().positive(),
    annotation: label,
  }),
  z.strictObject({
    kind: z.literal(sceneKinds.repair),
    state: z.enum(repairStates),
    annotation: label,
  }),
  z.strictObject({
    kind: z.literal(sceneKinds.sampling),
    selectedIds: z.array(visualIdentifier).max(sceneVisualLimits.selected),
    annotation: label,
  }),
]);
export function visualIssues(scene: {
  visual?: SceneVisual;
  nodes: unknown[];
  edges: unknown[];
  demo?: unknown;
  references: SourceReference[];
  beats: { visual?: BeatVisual; activeNodes: unknown[]; activeEdges?: unknown[]; demo?: unknown }[];
}): (string | number)[][] {
  const issues: (string | number)[][] = [];
  const visual = scene.visual;
  if (!visual) {
    if (!scene.nodes.length) issues.push(['nodes']);
    scene.beats.forEach((beat, i) => {
      if (beat.visual) issues.push(['beats', i, 'visual']);
    });
    return issues;
  }
  if (scene.nodes.length || scene.edges.length || scene.demo) issues.push(['visual']);
  if (visual.kind === sceneKinds.code) {
    const reference = scene.references[visual.referenceIndex];
    if (
      !reference?.line ||
      !reference.endLine ||
      reference.endLine - reference.line + 1 > sceneVisualLimits.codeLines
    )
      issues.push(['visual', 'referenceIndex']);
  }
  if (
    visual.kind === sceneKinds.repair &&
    (visual.changedLine > visual.before.length ||
      visual.changedLine > visual.after.length ||
      visual.before[visual.changedLine - 1] === visual.after[visual.changedLine - 1])
  )
    issues.push(['visual', 'changedLine']);
  if (
    visual.kind === sceneKinds.sampling &&
    new Set(visual.items.map((item) => item.id)).size !== visual.items.length
  )
    issues.push(['visual', 'items']);
  scene.beats.forEach((beat, i) => {
    const state = beat.visual;
    if (
      !state ||
      state.kind !== visual.kind ||
      beat.activeNodes.length ||
      beat.activeEdges?.length ||
      beat.demo
    ) {
      issues.push(['beats', i, 'visual']);
      return;
    }
    if (state.kind === sceneKinds.code && visual.kind === sceneKinds.code) {
      const reference = scene.references[visual.referenceIndex];
      if (
        !reference?.line ||
        !reference.endLine ||
        state.line < reference.line ||
        state.line > reference.endLine
      )
        issues.push(['beats', i, 'visual', 'line']);
    }
    if (
      state.kind === sceneKinds.sampling &&
      visual.kind === sceneKinds.sampling &&
      (new Set(state.selectedIds).size !== state.selectedIds.length ||
        state.selectedIds.some((id) => !visual.items.some((item) => item.id === id)))
    )
      issues.push(['beats', i, 'visual', 'selectedIds']);
  });
  return issues;
}

const text = z.string().trim().min(1);
const identifier = text.max(64).regex(/^[a-zA-Z0-9_-]+$/);
export const reference = sourceReferenceSchema.refine(
  (value) =>
    value.path.length <= 512 &&
    /^(?!\/|[A-Za-z]:)(?!.*\\)(?!.*(?:^|\/)\.\.(?:\/|$)).+$/.test(value.path),
  { path: ['path'] },
);
const references = z.array(reference).min(1).max(32);
const edgeSchema = z.strictObject({ from: identifier, to: identifier });
const demoStateSchema = z.strictObject({
  body: text.max(160),
  action: text.max(36).optional(),
  result: text.max(100).optional(),
});
const sceneSchema = z.strictObject({
  id: identifier,
  title: text.max(80),
  visual: sceneVisualSchema.optional(),
  demo: z.strictObject({ nodeId: identifier, title: text.max(60) }).optional(),
  nodes: z
    .array(z.strictObject({ id: identifier, label: text.max(36) }))
    .max(explainerLimits.nodes),
  edges: z.array(edgeSchema).max(explainerLimits.edges),
  beats: z
    .array(
      z.strictObject({
        visual: beatVisualSchema.optional(),
        text: text.max(120),
        durationSeconds: z.number().min(2).max(30),
        activeNodes: z.array(identifier).max(explainerLimits.nodes),
        activeEdges: z.array(edgeSchema).max(explainerLimits.edges).optional(),
        demo: demoStateSchema.optional(),
      }),
    )
    .min(1)
    .max(explainerLimits.beats),
  references,
});
function sceneDuration(scene: z.infer<typeof sceneSchema>) {
  return scene.beats.reduce((total, beat) => total + beat.durationSeconds, 0);
}
export const explainerSchema = z
  .strictObject({
    schemaVersion: z.literal(1),
    codeEvidence: evidenceListSchema.optional(),
    id: identifier,
    type: z.enum(assessmentTypes),
    title: text.max(120),
    scope: z.array(text.max(120)).min(1).max(12),
    snapshot: z.strictObject({
      revision: text.max(128),
      capturedAt: z.iso.datetime({ offset: true }),
      includesUncommitted: z.boolean(),
    }),
    comparison: changeComparisonSchema.optional(),
    scenes: z.array(sceneSchema).min(1).max(explainerLimits.scenes),
    companion: z.strictObject({
      paragraphs: z.array(text.max(6000)).min(1).max(12),
      references,
      diagram: z.strictObject({ format: z.literal('mermaid'), source: text.max(8000) }).optional(),
    }),
  })
  .superRefine((value, context) => {
    const issue = (path: (string | number)[], reason: string) =>
      context.addIssue({ code: 'custom', path, params: { reason } });
    if (
      value.scenes.reduce((sum, scene) => sum + sceneDuration(scene), 0) >
      explainerLimits.durationSeconds
    )
      issue(['scenes'], explainerIssueCodes.duration);
    const words = value.companion.paragraphs.join(' ').split(/\s+/u).filter(Boolean).length;
    if (words > explainerLimits.companionWords)
      issue(['companion', 'paragraphs'], explainerIssueCodes.words);
    if (
      (value.type === assessmentTypes.change) !== Boolean(value.comparison) ||
      (value.comparison &&
        (value.comparison.head !== value.snapshot.revision ||
          value.comparison.includesUncommitted !== value.snapshot.includesUncommitted))
    )
      issue(['comparison'], explainerIssueCodes.comparison);
    const ids = new Set<string>();
    value.scenes.forEach((scene, index) => {
      if (ids.has(scene.id)) issue(['scenes', index, 'id'], explainerIssueCodes.reference);
      ids.add(scene.id);
      visualIssues(scene).forEach((path) =>
        issue(['scenes', index, ...path], explainerIssueCodes.visual),
      );
      const nodes = new Set(scene.nodes.map((node) => node.id));
      if (nodes.size !== scene.nodes.length)
        issue(['scenes', index, 'nodes'], explainerIssueCodes.reference);
      if (
        scene.edges.some(
          (edge) => !nodes.has(edge.from) || !nodes.has(edge.to) || edge.from === edge.to,
        )
      )
        issue(['scenes', index, 'edges'], explainerIssueCodes.reference);
      if (scene.demo && !nodes.has(scene.demo.nodeId))
        issue(['scenes', index, 'demo', 'nodeId'], explainerIssueCodes.reference);
      scene.beats.forEach((beat, beatIndex) => {
        if (Boolean(scene.demo) !== Boolean(beat.demo))
          issue(['scenes', index, 'beats', beatIndex, 'demo'], explainerIssueCodes.demo);
        if (
          beat.activeEdges?.some(
            (edge) =>
              !scene.edges.some(
                (candidate) => candidate.from === edge.from && candidate.to === edge.to,
              ),
          )
        )
          issue(['scenes', index, 'beats', beatIndex, 'activeEdges'], explainerIssueCodes.flow);
        if (
          beat.activeNodes.some((id) => !nodes.has(id)) ||
          new Set(beat.activeNodes).size !== beat.activeNodes.length
        )
          issue(
            ['scenes', index, 'beats', beatIndex, 'activeNodes'],
            explainerIssueCodes.reference,
          );
      });
    });
  });
