import type { ExplainerTheme } from './theme';
import { Circle, Line } from '@motion-canvas/2d';
import { all, tween, type ThreadGenerator } from '@motion-canvas/core';
import type { ExplainerScene } from '@code-comprehension/quiz-contract';
import { type NodePlacement, type SceneBeat } from './visuals';

export function createFlow(
  scene: ExplainerScene,
  placements: Map<string, NodePlacement>,
  palette: ExplainerTheme,
) {
  const paths = scene.edges.map((edge, index) => {
    const from = placements.get(edge.from)!;
    const to = placements.get(edge.to)!;
    const direction = Math.sign(to.x - from.x);
    const intervening = [...placements.values()].some(
      (node) =>
        node.x > Math.min(from.x, to.x) && node.x < Math.max(from.x, to.x),
    );
    const routeY = 120 + index * 6;
    const line = new Line({
      points: intervening
        ? [
            [from.x, from.height / 2 - 20],
            [from.x, routeY],
            [to.x, routeY],
            [to.x, to.height / 2 - 20],
          ]
        : [
            [from.x + (direction * from.width) / 2, -20],
            [to.x - (direction * to.width) / 2, -20],
          ],
      stroke: palette.line,
      lineWidth: 2,
      endArrow: true,
      arrowSize: 8,
    });
    const marker = new Circle({
      width: 10,
      height: 10,
      fill: palette.accent,
      opacity: 0,
    });
    return { edge, line, marker };
  });
  function* animate(beat: SceneBeat, reducedMotion: boolean): ThreadGenerator {
    const active = paths.filter((path) =>
      beat.activeEdges?.some(
        (edge) => edge.from === path.edge.from && edge.to === path.edge.to,
      ),
    );
    paths.forEach((path) => {
      path.line.stroke(active.includes(path) ? palette.accent : palette.line);
      path.marker.opacity(0);
    });
    // Traversal is part of the reading beat, so seeking and duration stay deterministic.
    yield* all(
      ...active.map((path) =>
        tween(beat.durationSeconds, (progress) => {
          path.marker.opacity(reducedMotion || progress === 1 ? 0 : 1);
          path.marker.position(
            path.line.getPointAtPercentage(progress).position,
          );
        }),
      ),
    );
  }
  return { nodes: paths.flatMap((path) => [path.line, path.marker]), animate };
}
