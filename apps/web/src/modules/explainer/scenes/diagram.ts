import type { ExplainerScene } from '@code-comprehension/quiz-contract';
import { Txt } from '@motion-canvas/2d';
import { createFlow } from '../flow';
import type { ExplainerTheme } from '../types.ts';
import { type SceneBeat } from '../types.ts';
import { createDemo, createNode, placeNodes } from '../visuals';

export function createDiagramScene(scene: ExplainerScene, palette: ExplainerTheme) {
  const nodes = [];
  const placements = placeNodes(scene);
  const flow = createFlow(scene, placements, palette);
  nodes.push(...flow.nodes);
  const demo = scene.demo
    ? createDemo(scene, placements.get(scene.demo.nodeId)!, palette)
    : undefined;
  const boxes = scene.nodes.map((node) => {
    const box =
      node.id === scene.demo?.nodeId
        ? demo!.box
        : createNode(node.label, placements.get(node.id)!, palette);
    nodes.push(box);

    return box;
  });

  function* animate(beat: SceneBeat, reducedMotion: boolean) {
    demo?.show(beat);
    boxes.forEach((box, index) => {
      const active = beat.activeNodes.includes(scene.nodes[index]!.id);
      box.stroke(active ? palette.accent : palette.line);
      const isDemo = box === demo?.box;
      const inactiveFill = index === boxes.length - 1 ? palette.secondary : palette.paper;
      box.fill(isDemo ? palette.paper : active ? palette.accent : inactiveFill);

      if (!isDemo) {
        box
          .findAll((node): node is Txt => node instanceof Txt)
          .forEach((label) => label.fill(active ? palette.paper : palette.ink));
      }
    });
    yield* flow.animate(beat, reducedMotion);
  }

  return { nodes, animate };
}
