import { z } from 'zod';
import type { SourceReference } from '../../code-evidence/schemas.ts';

export const sceneKinds = { code: 'code', repair: 'repair', sampling: 'sampling' } as const;
export const repairStates = { before: 'before', after: 'after' } as const;
export const sceneVisualIssue = 'explainer_visual';
export const sceneVisualLimits = {
  codeLines: 6,
  codeCharacters: 160,
  items: 12,
  selected: 4,
} as const;
const label = z.string().trim().min(1).max(60);
const identifier = z
  .string()
  .min(1)
  .max(64)
  .regex(/^[a-zA-Z0-9_-]+$/);
const codeLines = z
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
      .array(z.strictObject({ id: identifier, label: label.max(16) }))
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
    selectedIds: z.array(identifier).max(sceneVisualLimits.selected),
    annotation: label,
  }),
]);
export type SceneVisual = z.infer<typeof sceneVisualSchema>;
export type BeatVisual = z.infer<typeof beatVisualSchema>;

/** Return the invalid field relative to a scene, so CLI feedback stays actionable. */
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
