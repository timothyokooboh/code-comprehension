export const W = 1600,
  H = 900;
export const clamp = (n) => Math.max(0, Math.min(1, n));
export const ease = (n) => 1 - (1 - clamp(n)) ** 3;
export function createDrawing(ctx, colors) {
  const c = {
    blue: colors['Brand/500'],
    pale: colors['Brand/100'],
    line: colors['Brand/200'],
    ink: colors['Neutral/900'],
    muted: colors['Neutral/500'],
    green: colors['Success/900'],
    mint: colors['Success/100'],
    pink: colors['Critical/100'],
    rose: colors['Critical/600'],
    cream: colors['Warning/100'],
    white: '#ffffff',
  };
  function box(x, y, w, h, fill = c.white, r = 24, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  function text(value, x, y, size = 32, color = c.ink, weight = 500, align = 'left', mono = false) {
    ctx.font = `${weight} ${size}px ${mono ? 'ui-monospace, Menlo, monospace' : 'Arial, sans-serif'}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y);
  }
  function lines(value, x, y, width, size = 32, color = c.ink, weight = 500, lineHeight = 1.35) {
    ctx.font = `${weight} ${size}px Arial, sans-serif`;
    const rows = [];
    let row = '';
    for (const word of value.split(' ')) {
      const next = row ? `${row} ${word}` : word;
      if (ctx.measureText(next).width > width && row) {
        rows.push(row);
        row = word;
      } else row = next;
    }
    rows.push(row);
    rows.forEach((s, i) => text(s, x, y + i * size * lineHeight, size, color, weight));
    return rows.length * size * lineHeight;
  }
  function group(alpha, dy, render) {
    ctx.save();
    ctx.globalAlpha *= clamp(alpha);
    ctx.translate(0, dy);
    render();
    ctx.restore();
  }
  function enter(t, start, render, reduced = false) {
    const p = reduced ? Number(t >= start) : ease((t - start) / 0.55);
    group(p, (1 - p) * 24, render);
  }
  function pill(label, x, y, fill = c.pale, color = c.blue, size = 23) {
    ctx.font = `600 ${size}px Arial`;
    const w = ctx.measureText(label).width + 38;
    box(x, y, w, 46, fill, 23);
    text(label, x + w / 2, y + 23, size, color, 600, 'center');
    return w;
  }
  function line(x1, y1, x2, y2, color = c.line, width = 4) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  function dot(x, y, r, color) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function check(x, y, color = c.green) {
    line(x - 10, y, x - 2, y + 8, color, 4);
    line(x - 2, y + 8, x + 13, y - 10, color, 4);
  }
  function brand(label, x = 70, y = 55, color = c.ink) {
    box(x, y - 20, 42, 42, c.blue, 12);
    text('‹/›', x + 21, y + 1, 23, c.white, 700, 'center');
    text(label, x + 58, y + 2, 25, color, 700);
  }
  function cursor(x, y, pressed = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(pressed ? 0.9 : 1, pressed ? 0.9 : 1);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 32);
    ctx.lineTo(8, 24);
    ctx.lineTo(15, 38);
    ctx.lineTo(22, 34);
    ctx.lineTo(15, 20);
    ctx.lineTo(28, 20);
    ctx.closePath();
    ctx.fillStyle = c.ink;
    ctx.fill();
    ctx.strokeStyle = c.white;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }
  function windowFrame(x, y, w, h, label) {
    box(x, y, w, h, c.white, 26, c.line);
    line(x, y + 60, x + w, y + 60, c.line, 2);
    [0, 1, 2].forEach((i) => dot(x + 28 + i * 21, y + 30, 6, c.line));
    text(label, x + w / 2, y + 30, 19, c.muted, 500, 'center');
  }
  return {
    ctx,
    c,
    box,
    text,
    lines,
    group,
    enter,
    pill,
    line,
    dot,
    check,
    brand,
    cursor,
    windowFrame,
  };
}
