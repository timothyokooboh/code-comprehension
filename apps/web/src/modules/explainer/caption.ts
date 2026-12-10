import { Node, Txt } from '@motion-canvas/2d';
import { easeOutCubic, tween, waitFor } from '@motion-canvas/core';
import type { ExplainerTheme } from './types.ts';

const captionWidth = 1120;
const entranceSeconds = 0.24;
const exitSeconds = 0.24;
const risePixels = 8;
const maxRevealFraction = 0.35;
const captionY = 178;
const initialWordGapSeconds = 0.105;
const minimumWordGapSeconds = 0.06;
const wordGapAccelerationSeconds = 0.002;
const punctuationPauseSeconds = 0.065;

/** Pre-position every word so revealing text never changes its wrapping. */
function layoutWords(text: string, palette: ExplainerTheme) {
  const { captionSize: fontSize, captionLineHeight: lineHeight, font: fontFamily } = palette;
  const context = document.createElement('canvas').getContext('2d')!;
  context.font = `500 ${fontSize}px ${fontFamily}`;
  const space = context.measureText(' ').width;
  const lines: { text: string; width: number }[][] = [[]];
  let width = 0;
  for (const word of text.trim().split(/\s+/u)) {
    const measured = context.measureText(word).width;
    if (width && width + space + measured > captionWidth) {
      lines.push([]);
      width = 0;
    }
    lines.at(-1)!.push({ text: word, width: measured });
    width += (width ? space : 0) + measured;
  }
  return lines.flatMap((line, row) => {
    const lineWidth = line.reduce((sum, word) => sum + word.width, 0) + space * (line.length - 1);
    let x = -lineWidth / 2;
    return line.map((word) => {
      const position = {
        ...word,
        x: x + word.width / 2,
        y: (row - (lines.length - 1) / 2) * lineHeight,
      };
      x += word.width + space;
      return position;
    });
  });
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function createCaption(palette: ExplainerTheme) {
  const { captionSize: fontSize, font: fontFamily } = palette;
  const node = new Node({ y: captionY });
  function* show(text: string, duration: number, reducedMotion: boolean, finalBeat: boolean) {
    node.removeChildren();
    node.opacity(1);
    node.y(captionY);
    const placements = layoutWords(text, palette);
    const words = placements.map(
      (word) =>
        new Txt({
          text: word.text,
          x: word.x,
          y: word.y,
          fontSize,
          fontFamily,
          fontWeight: 500,
          fill: palette.ink,
        }),
    );
    node.add(words);
    if (reducedMotion) {
      yield* waitFor(duration);
      return;
    }
    let delay = 0;
    const starts = placements.map((word, index) => {
      const start = delay;
      delay +=
        Math.max(
          minimumWordGapSeconds,
          initialWordGapSeconds - index * wordGapAccelerationSeconds,
        ) + (/[.,—]$/u.test(word.text) ? punctuationPauseSeconds : 0);
      return start;
    });
    const scale = Math.min(
      1,
      (duration * maxRevealFraction) / ((starts.at(-1) ?? 0) + entranceSeconds),
    );
    yield* tween(duration, (progress) => {
      const seconds = progress * duration;
      words.forEach((word, index) => {
        const reveal = easeOutCubic(
          clamp((seconds - starts[index]! * scale) / (entranceSeconds * scale)),
        );
        word.opacity(reveal);
        word.y(placements[index]!.y + risePixels * (1 - reveal));
      });
      const exit = finalBeat
        ? 0
        : easeOutCubic(clamp((seconds - (duration - exitSeconds)) / exitSeconds));
      node.opacity(1 - exit);
      node.y(captionY - risePixels * exit);
    });
  }
  return { node, show };
}
