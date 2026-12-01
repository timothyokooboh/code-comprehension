import type { ExplainerTheme } from './theme';
import { makeScene2D, Txt } from '@motion-canvas/2d';
import { all, waitFor } from '@motion-canvas/core';
import type { Explainer } from '@code-comprehension/quiz-contract';
import { createDemo, createNode, placeNodes } from './visuals';
import { createFlow } from './flow';
export { presentation } from './visuals';

export function createWalkthrough(data: Explainer, palette: ExplainerTheme, reducedMotion = false) {
  return makeScene2D(function* (view) {
    view.fill(palette.background);
    view.fontFamily(palette.font);
    for (const scene of data.scenes) {
      view.removeChildren();
      view.add(
        new Txt({
          text: scene.title,
          y: -190,
          fontSize: palette.titleSize,
          fontWeight: 500,
          fill: palette.ink,
          width: 1160,
          textWrap: true,
        }),
      );
      const placements = placeNodes(scene);
      const flow = createFlow(scene, placements, palette);
      view.add(flow.nodes);
      const demo = scene.demo
        ? createDemo(scene, placements.get(scene.demo.nodeId)!, palette)
        : undefined;
      const boxes = scene.nodes.map((node) => {
        const box =
          node.id === scene.demo?.nodeId
            ? demo!.box
            : createNode(node.label, placements.get(node.id)!, palette);
        view.add(box);
        return box;
      });
      const caption = new Txt({
        y: 185,
        width: 1120,
        fontSize: palette.captionSize,
        textWrap: true,
        fill: palette.muted,
      });
      view.add(caption);
      for (const beat of scene.beats) {
        caption.text(beat.text);
        demo?.show(beat);
        boxes.forEach((box, index) => {
          const active = beat.activeNodes.includes(scene.nodes[index]!.id);
          box.stroke(active ? palette.accent : palette.line);
          box.fill(
            active && box !== demo?.box ? palette.active : palette.paper,
          );
        });
        yield* all(
          waitFor(beat.durationSeconds),
          flow.animate(beat, reducedMotion),
        );
      }
    }
  });
}
