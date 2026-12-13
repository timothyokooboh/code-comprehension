import { sceneKinds, type ExplainerScene } from '@code-comprehension/quiz-contract';
import { Rect, Txt } from '@motion-canvas/2d';
import { all, easeOutCubic, tween } from '@motion-canvas/core';
import { explainerMessages as copy } from '../../../shared/locales/explainer.en.ts';
import { travelSeconds } from '../constants.ts';
import type { ExplainerTheme } from '../types.ts';
import { type SceneBeat } from '../types.ts';

const homePosition = (index: number): [number, number] => [
  -440 + (index % 4) * 120,
  -110 + Math.floor(index / 4) * 80,
];

const selectedPosition = (index: number): [number, number] => [
  240 + (index % 2) * 145,
  -90 + Math.floor(index / 2) * 100,
];

function card(label: string, position: [number, number], palette: ExplainerTheme, ghost = false) {
  const box = new Rect({
    position,
    width: 100,
    height: 58,
    radius: palette.cardRadius,
    fill: ghost ? palette.secondary : palette.paper,
    stroke: palette.line,
    lineWidth: 1,
    opacity: ghost ? 0.5 : 1,
  });
  box.add(
    new Txt({
      text: label,
      fontSize: palette.actionSize,
      width: 90,
      textWrap: true,
      textAlign: 'center',
      fill: palette.ink,
    }),
  );

  return box;
}

export function createSamplingScene(scene: ExplainerScene, palette: ExplainerTheme) {
  if (scene.visual?.kind !== sceneKinds.sampling) throw new TypeError('Expected sampling scene');
  const visual = scene.visual;
  const tray = new Rect({
    x: 310,
    y: -40,
    width: 330,
    height: 265,
    radius: palette.trayRadius,
    fill: palette.active,
    stroke: palette.line,
    lineWidth: 2,
  });
  const bank = new Txt({
    x: -260,
    y: -180,
    text: copy.selectionLabel(visual.bankLabel, visual.items.length),
    fontSize: palette.samplingSize,
    fill: palette.muted,
  });
  const label = new Txt({
    x: 310,
    y: -145,
    width: 300,
    fontSize: palette.samplingSize,
    textAlign: 'center',
    fill: palette.ink,
  });
  const annotation = new Txt({
    x: -255,
    y: 100,
    width: 450,
    textWrap: true,
    fontSize: palette.samplingSize,
    fill: palette.accent,
  });
  const originals = visual.items.map((item, index) =>
    card(item.label, homePosition(index), palette, true),
  );
  const cards = visual.items.map((item, index) => card(item.label, homePosition(index), palette));

  function* animate(beat: SceneBeat, reducedMotion: boolean) {
    if (beat.visual?.kind !== sceneKinds.sampling) return;
    const state = beat.visual;
    label.text(copy.selectionLabel(visual.selectionLabel, state.selectedIds.length));
    annotation.text(state.annotation);
    yield* all(
      ...cards.map((box, index) => {
        const slot = state.selectedIds.indexOf(visual.items[index]!.id);
        const target = slot < 0 ? homePosition(index) : selectedPosition(slot);
        const from = box.position();
        box.fill(slot < 0 ? palette.paper : palette.accent);
        box
          .findFirst((node): node is Txt => node instanceof Txt)!
          .fill(slot < 0 ? palette.ink : palette.paper);

        return tween(beat.durationSeconds, (progress) => {
          const amount = reducedMotion
            ? 1
            : easeOutCubic(Math.min(1, (progress * beat.durationSeconds) / travelSeconds));
          box.position([
            from.x + (target[0] - from.x) * amount,
            from.y + (target[1] - from.y) * amount,
          ]);
        });
      }),
    );
  }

  return { nodes: [tray, bank, label, annotation, ...originals, ...cards], animate };
}
