import { rowHeight } from '../constants.ts';
import { Rect, Txt } from '@motion-canvas/2d';
import type { ExplainerTheme } from '../types.ts';

export function createEditor(label: string, lines: string[], palette: ExplainerTheme) {
  const panel = new Rect({
    x: -150,
    y: -55,
    width: 790,
    height: 270,
    radius: palette.nodeRadius,
    fill: palette.paper,
    stroke: palette.line,
    lineWidth: 2,
  });
  panel.add(
    new Txt({
      text: label,
      x: 0,
      y: -112,
      width: 740,
      fontSize: palette.editorSize,
      textWrap: true,
      fill: palette.muted,
    }),
  );
  const rows = lines.map((text, index) => {
    const row = new Rect({
      y: -69 + index * rowHeight,
      width: 760,
      height: rowHeight,
      radius: palette.rowRadius,
    });
    row.add(
      new Txt({
        text,
        width: 730,
        fontFamily: palette.mono,
        fontSize: palette.editorSize,
        lineHeight: palette.editorLineHeight,
        textWrap: true,
        fill: palette.ink,
      }),
    );
    panel.add(row);

    return row;
  });
  const annotation = new Txt({
    x: 425,
    y: -45,
    width: 235,
    fontSize: palette.nodeSize,
    textWrap: true,
    fill: palette.accent,
  });

  return { panel, rows, annotation };
}
