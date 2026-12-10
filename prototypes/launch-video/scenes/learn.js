import { copy } from '../messages.js';
import { ease } from '../drawing.js';
export function hook(d, t, reduced) {
  const { c, box, text, enter, line } = d;
  enter(
    t,
    0,
    () => {
      text(copy.hook[0], 90, 290, 70, c.muted, 500);
      text(copy.hook[1], 90, 390, 78, c.ink, 700);
    },
    reduced,
  );
  enter(t, 0.55, () => d.pill(copy.hookNote, 90, 490, c.blue, c.white, 26), reduced);
  enter(
    t,
    0.15,
    () => {
      box(1000, 210, 500, 410, c.white, 28, c.line);
      text(copy.featureBranch, 1040, 258, 22, c.muted, 500, 'left', true);
      line(1040, 300, 1460, 300, c.line, 2);
      copy.changes.forEach((s, i) => {
        box(1030, 330 + i * 78, 440, 54, c.mint, 10);
        text(s, 1050, 357 + i * 78, 21, c.green, 500, 'left', true);
      });
      d.pill('✓', 1400, 580, c.blue, c.white, 34);
    },
    reduced,
  );
}
export function scope(d, t, reduced) {
  const { c, box, text, enter } = d;
  text(copy.pathsTitle, 800, 145, 49, c.ink, 700, 'center');
  copy.paths.forEach((p, i) => {
    const column = i % 2,
      row = Math.floor(i / 2);
    enter(
      t,
      row ? 0.25 : 0,
      () => {
        const x = 100 + column * 720,
          y = 215 + row * 235;
        box(x, y, 680, 210, column ? c.cream : c.pale, 24);
        text(p.label, x + 34, y + 35, 20, c.muted, 700);
        text(p.title, x + 34, y + 83, 32, c.ink, 700);
        box(x + 28, y + 120, 624, 66, c.white, 14);
        text(p.command, x + 50, y + 153, 30, c.blue, 600, 'left', true);
      },
      reduced,
    );
  });
  enter(
    t,
    1.4,
    () => {
      box(190, 705, 1220, 80, c.ink, 20);
      text(copy.prompt, 245, 745, 30, c.white);
      d.cursor(1300, 738, t > 2.5);
    },
    reduced,
  );
  text(copy.grounded, 800, 825, 25, c.muted, 500, 'center');
}
export function explainer(d, t, reduced) {
  const { c, box, text, line, dot, enter } = d;
  text(copy.learnTitle, 800, 151, 52, c.ink, 700, 'center');
  const switched = t > 3.1;
  enter(
    t,
    0,
    () => {
      d.windowFrame(110, 230, 1380, 420, copy.paths[1].command);
      box(165, 325, 270, 255, c.pale, 22);
      text(copy.first, 300, 385, 32, c.blue, 700, 'center');
      d.pill(copy.answer, 211, 442, c.white, c.ink, 22);
      line(465, 451, 675, 451, c.line, 6);
      box(690, 325, 270, 255, switched ? c.pale : c.cream, 22);
      text(switched ? copy.second : copy.feedback, 825, 385, 32, c.ink, 700, 'center');
      if (switched) {
        d.pill(copy.answer, 735, 442, c.white, c.ink, 22);
      } else {
        d.check(825, 475, c.ink);
      }
      box(1050, 390, 365, 114, switched ? c.mint : c.blue, 18);
      text(
        switched ? copy.blocked : copy.retake,
        1232,
        447,
        27,
        switched ? c.green : c.white,
        600,
        'center',
      );
    },
    reduced,
  );
  if (t > 1.6 && t < 3.2) d.cursor(1260, 480, t > 2.9);
  if (switched) {
    const p = reduced ? 1 : ease((t - 3.1) / 1.2);
    dot(470 + p * 190, 451, 15, c.rose);
    line(672, 418, 672, 485, c.rose, 7);
    d.pill('01 ≠ 02', 532, 510, c.pink, c.rose, 27);
  }
  d.enter(t, 0.7, () => d.lines(copy.learnCaption, 255, 733, 1120, 37, c.ink, 600), reduced);
}
export function evidence(d, t, reduced) {
  const { c, box, text, enter } = d;
  text(copy.evidenceTitle, 90, 165, 52, c.ink, 700);
  enter(
    t,
    0,
    () => {
      d.windowFrame(90, 245, 1050, 475, copy.codeTag);
      text(copy.path, 125, 345, 23, c.muted, 500, 'left', true);
      copy.code.forEach((s, i) => {
        const active = i === 4 || i === 7,
          y = 402 + i * 37;
        if (active && t > 0.65) box(115, y - 18, 1000, 35, c.pale, 6);
        text(String(copy.codeStart + i), 135, y, 21, c.muted, 400, 'left', true);
        text(s, 195, y, 24, active ? c.blue : c.ink, active ? 600 : 400, 'left', true);
      });
    },
    reduced,
  );
  enter(
    t,
    1,
    () => {
      d.pill('↖', 1190, 390, c.blue, c.white, 44);
      d.lines(copy.highlight, 1190, 495, 300, 38, c.ink, 700);
    },
    reduced,
  );
  text(copy.evidenceCaption, 800, 790, 29, c.muted, 500, 'center');
}
