import { Circle, Rect, Txt } from '@motion-canvas/2d';
import type { ExplainerScene } from '@code-comprehension/quiz-contract';

export const palette = {
  background: '#f4f1ff',
  paper: '#ffffff',
  ink: '#302747',
  muted: '#70638a',
  line: '#d5cbea',
  active: '#e5d9ff',
  accent: '#7450cd',
  secondary: '#fff0e7',
};
export const presentation = { width: 1280, height: 480, fps: 30 };
export type SceneBeat = ExplainerScene['beats'][number];
export type NodePlacement = { x: number; width: number; height: number };
export function placeNodes(scene: ExplainerScene): Map<string, NodePlacement> {
  const regular = scene.nodes.filter((node) => node.id !== scene.demo?.nodeId);
  const placements = new Map<string, NodePlacement>();
  regular.forEach((node, index) =>
    placements.set(node.id, {
      x: scene.demo
        ? regular.length === 1
          ? 220
          : 80 + index * (380 / (regular.length - 1))
        : (index - (regular.length - 1) / 2) * 290,
      width: scene.demo ? 160 : 250,
      height: 110,
    }),
  );
  if (scene.demo)
    placements.set(scene.demo.nodeId, { x: -330, width: 500, height: 250 });
  return placements;
}
export function createNode(label: string, placement: NodePlacement) {
  const box = new Rect({
    ...placement,
    y: -50,
    radius: 14,
    fill: palette.paper,
    stroke: palette.line,
    lineWidth: 2,
  });
  box.add(
    new Txt({
      text: label,
      textAlign: 'center',
      width: placement.width - 24,
      textWrap: true,
      fontSize: 23,
      fill: palette.ink,
    }),
  );
  return box;
}
export function createDemo(scene: ExplainerScene, placement: NodePlacement) {
  const box = new Rect({
    ...placement,
    y: -50,
    radius: 14,
    fill: palette.paper,
    stroke: palette.line,
    lineWidth: 2,
  });
  const title = new Txt({
    text: scene.demo!.title,
    y: -68,
    width: 450,
    fontSize: 22,
    fill: palette.ink,
    textWrap: true,
  });
  const body = new Txt({
    y: 15,
    width: 430,
    fontSize: 21,
    lineHeight: 28,
    textWrap: true,
    fill: palette.muted,
  });
  const action = new Rect({
    y: 99,
    width: 450,
    height: 32,
    radius: 6,
    fill: palette.accent,
  });
  const actionText = new Txt({
    width: 430,
    fontSize: 17,
    fill: palette.paper,
    textWrap: true,
  });
  action.add(actionText);
  const input = new Rect({
    y: 15,
    width: 454,
    height: 114,
    radius: 8,
    stroke: palette.line,
    lineWidth: 1,
  });
  const windowLabel = new Txt({
    text: scene.nodes.find((node) => node.id === scene.demo!.nodeId)!.label,
    y: -109,
    x: 24,
    width: 390,
    fontSize: 16,
    fill: palette.muted,
  });
  const dots = [-225, -212, -199].map(
    (x) => new Circle({ x, y: -109, width: 6, height: 6, fill: palette.line }),
  );
  const result = new Rect({
    y: 15,
    width: 454,
    height: 114,
    radius: 8,
    fill: palette.secondary,
    opacity: 0,
  });
  const resultText = new Txt({
    width: 425,
    fontSize: 22,
    lineHeight: 28,
    textWrap: true,
    fill: palette.ink,
  });
  result.add(resultText);
  box.add([...dots, windowLabel, title, input, body, result, action]);
  function show(beat: SceneBeat) {
    body.text(beat.demo!.body);
    actionText.text(beat.demo!.action ?? '');
    action.opacity(beat.demo!.action ? 1 : 0);
    resultText.text(beat.demo!.result ?? '');
    result.opacity(beat.demo!.result ? 1 : 0);
    body.opacity(beat.demo!.result ? 0 : 1);
  }
  return { box, show };
}
