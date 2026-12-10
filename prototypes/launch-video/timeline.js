import { copy } from './messages.js';
import { W, H, createDrawing, clamp, ease } from './drawing.js';
import { hook, scope, explainer, evidence } from './scenes/learn.js';
import { quiz, review, closing } from './scenes/quiz.js';
export const duration = 48;
export const chapters = [
  { start: 0, end: 5, draw: hook },
  { start: 5, end: 12, draw: scope },
  { start: 12, end: 19, draw: explainer },
  { start: 19, end: 25, draw: evidence },
  { start: 25, end: 34, draw: quiz },
  { start: 34, end: 41, draw: review },
  { start: 41, end: 48, draw: closing },
].map((scene, i) => ({ ...scene, label: copy.scenes[i] }));
export async function createFilm(canvas) {
  const tokens = await fetch('../../packages/ui-foundations/src/primitives.json').then((r) =>
    r.json(),
  );
  const colors = Object.fromEntries(
    tokens.colors.map((token) => [token.name.replace('Colors/', ''), token.hex]),
  );
  const ctx = canvas.getContext('2d');
  canvas.width = W;
  canvas.height = H;
  const d = createDrawing(ctx, colors);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(seconds) {
    const time = Math.min(duration - 0.001, Math.max(0, seconds));
    const index = chapters.findIndex((s) => time >= s.start && time < s.end);
    const scene = chapters[index],
      local = time - scene.start;
    ctx.clearRect(0, 0, W, H);
    d.box(0, 0, W, H, d.c.white, 0);
    d.brand(copy.brand);
    d.text(
      `${String(index + 1).padStart(2, '0')} / 07`,
      1530,
      57,
      22,
      d.c.muted,
      500,
      'right',
      true,
    );
    const p = reduced ? 1 : ease(local / 0.3);
    d.group(p, (1 - p) * 18, () => scene.draw(d, local, reduced));
    d.box(70, 865, 1460, 4, d.c.line, 2);
    d.box(70, 865, 1460 * clamp(seconds / duration), 4, d.c.blue, 2);
  }
  return { draw };
}
