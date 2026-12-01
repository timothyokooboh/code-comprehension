import { Txt } from '@motion-canvas/2d';
import type { ExplainerScene } from '@code-comprehension/quiz-contract';
import { createDemo, createNode, placeNodes, palette, type SceneBeat } from '../visuals';
import { createFlow } from '../flow';

export function createDiagramScene(scene: ExplainerScene) {
  const nodes = [];
  const placements = placeNodes(scene);
  const flow = createFlow(scene, placements);
  nodes.push(...flow.nodes);
  const demo = scene.demo
    ? createDemo(scene, placements.get(scene.demo.nodeId)!)
    : undefined;
  const boxes = scene.nodes.map((node) => {
    const box =
      node.id === scene.demo?.nodeId
        ? demo!.box
        : createNode(node.label, placements.get(node.id)!);
    nodes.push(box);
    return box;
  });

  function* animate(beat: SceneBeat, reducedMotion: boolean) {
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
    yield* flow.animate(beat, reducedMotion);
  }
  return { nodes, animate };
}
