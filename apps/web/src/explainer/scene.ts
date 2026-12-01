import { makeScene2D, Txt } from '@motion-canvas/2d';
import { all } from '@motion-canvas/core';
import type { Explainer } from '@code-comprehension/quiz-contract';
import { createDemo, createNode, placeNodes, palette } from './visuals';
import { createFlow } from './flow';
import { createCaption } from './caption';
export { presentation } from './visuals';

export function createWalkthrough(data: Explainer, reducedMotion = false) {
  return makeScene2D(function* (view) {
    view.fill(palette.background);
    view.fontFamily('system-ui, sans-serif');
    for (const scene of data.scenes) {
      view.removeChildren();
      const placements = placeNodes(scene);
      const flow = createFlow(scene, placements);
      view.add(flow.nodes);
      const demo = scene.demo
        ? createDemo(scene, placements.get(scene.demo.nodeId)!)
        : undefined;
      const boxes = scene.nodes.map((node) => {
        const box =
          node.id === scene.demo?.nodeId
            ? demo!.box
            : createNode(node.label, placements.get(node.id)!);
        view.add(box);
        return box;
      });
      const caption = createCaption();
      view.add(caption.node);
      for (const beat of scene.beats) {
        demo?.show(beat);
        boxes.forEach((box, index) => {
          const active = beat.activeNodes.includes(scene.nodes[index]!.id);
          box.stroke(active ? palette.accent : palette.line);
          const isDemo = box === demo?.box;
          const inactiveFill = index === boxes.length - 1
            ? palette.secondary
            : palette.paper;
          box.fill(isDemo ? palette.paper : active ? palette.accent : inactiveFill);
          if (!isDemo) {
            box.findAll((node): node is Txt => node instanceof Txt)
              .forEach(label => label.fill(active ? palette.paper : palette.ink));
          }
        });
        yield* all(
          caption.show(
            beat.text,
            beat.durationSeconds,
            reducedMotion,
            scene === data.scenes.at(-1) && beat === scene.beats.at(-1),
          ),
          flow.animate(beat, reducedMotion),
        );
      }
    }
  });
}
