import { Rect, Txt } from '@motion-canvas/2d';
import { palette } from '../visuals';

export function createEditor(label: string, lines: string[]) {
  const panel = new Rect({ x: -150, y: -55, width: 790, height: 270, radius: 14,
    fill: palette.paper, stroke: palette.line, lineWidth: 2 });
  panel.add(new Txt({ text: label, x: 0, y: -112, width: 740, fontSize: 14,
    textWrap: true, fill: palette.muted }));
  const rowHeight = 36;
  const rows = lines.map((text, index) => {
    const row = new Rect({ y: -69 + index * rowHeight, width: 760, height: rowHeight, radius: 4 });
    row.add(new Txt({ text, width: 730, fontFamily: 'monospace', fontSize: 14, lineHeight: 16,
      textWrap: true, fill: palette.ink }));
    panel.add(row);
    return row;
  });
  const annotation = new Txt({ x: 425, y: -45, width: 235, fontSize: 23,
    textWrap: true, fill: palette.accent });
  return { panel, rows, annotation };
}
