import { copy } from '../messages.js';
import { clamp } from '../drawing.js';
function questionPanels(d, t, review, reduced) {
  const { c, box, text, lines } = d;
  const selected = review || t > 2,
    typed = review
      ? copy.written
      : copy.written.slice(0, Math.round(copy.written.length * clamp((t - 2.4) / 3.3)));
  box(90, 260, 650, 485, c.white, 26, c.line);
  box(770, 260, 740, 485, c.white, 26, c.line);
  d.pill(copy.mcqLabel, 122, 290);
  d.pill(copy.writtenLabel, 802, 290, c.cream, c.muted);
  lines(copy.questionOne, 122, 384, 565, 32, c.ink, 600);
  copy.choices.forEach((s, i) => {
    const y = 475 + i * 86,
      on = selected && i === 1;
    box(122, y, 586, 67, on ? c.pale : c.white, 14, on ? c.blue : c.line);
    d.dot(152, y + 34, 10, on ? c.blue : c.line);
    text(s, 176, y + 34, 24, c.ink, 500);
  });
  lines(copy.questionTwo, 802, 384, 650, 32, c.ink, 600);
  box(802, 475, 676, 175, c.pale, 16);
  lines(typed, 826, 512, 628, 28, c.ink, 500);
  if (review && t > 1.8) {
    d.pill(copy.correct, 122, 675, c.mint, c.green);
    d.pill(copy.good, 802, 675, c.mint, c.green);
  } else if (!review) {
    d.pill(
      t > 7 ? copy.submitted : copy.submit,
      1150,
      675,
      t > 7 ? c.mint : c.blue,
      t > 7 ? c.green : c.white,
      23,
    );
    if (t > 1 && t < 2.4) d.cursor(480, 600, t > 1.85);
    if (t > 6.4) d.cursor(1350, 700, t > 6.9);
  }
}
export function quiz(d, t, reduced) {
  d.text(copy.quizTitle, 800, 151, 52, d.c.ink, 700, 'center');
  d.text(copy.formats, 800, 210, 28, d.c.muted, 500, 'center');
  d.enter(t, 0, () => questionPanels(d, t, false, reduced), reduced);
}
export function review(d, t, reduced) {
  const { c, box, text, lines, enter } = d;
  text(copy.reviewTitle, 800, 151, 52, c.ink, 700, 'center');
  if (t < 1.8) {
    questionPanels(d, t, true, reduced);
    box(400, 745, 800, 65, c.blue, 20);
    text(copy.reviewing, 800, 777, 28, c.white, 500, 'center');
  } else {
    enter(
      t,
      1.8,
      () => {
        box(90, 265, 500, 440, c.white, 24, c.line);
        d.pill(copy.correct, 125, 300, c.mint, c.green);
        lines(copy.questionOne, 125, 405, 425, 31, c.ink, 600);
        lines(copy.mcqFeedback, 125, 545, 425, 29, c.muted);
        box(625, 265, 885, 440, c.pale, 24);
        d.pill(copy.good, 665, 300, c.mint, c.green);
        lines(copy.feedbackText, 665, 410, 790, 37, c.ink, 600);
        box(665, 585, 805, 68, c.white, 12);
        text(copy.evidenceLink, 695, 619, 27, c.blue, 600, 'left', true);
        text('↗', 1420, 619, 30, c.blue, 600);
      },
      reduced,
    );
  }
  text(copy.reviewNote, 800, 804, 25, c.muted, 500, 'center');
}
export function closing(d, t, reduced) {
  const { c, box, text, enter } = d;
  enter(
    t,
    0,
    () => {
      text(copy.closeTitle, 800, 220, 72, c.ink, 700, 'center');
      text(copy.closeSubtitle, 800, 306, 32, c.muted, 500, 'center');
    },
    reduced,
  );
  enter(
    t,
    0.4,
    () =>
      copy.endSkills.forEach((pair, row) =>
        pair.forEach((label, col) => {
          const x = 230 + col * 590,
            y = 400 + row * 90;
          box(x, y, 550, 68, col ? c.cream : c.pale, 16);
          text(label, x + 275, y + 34, 29, c.blue, 600, 'center', true);
        }),
      ),
    reduced,
  );
  enter(
    t,
    1.1,
    () => {
      box(185, 645, 1230, 90, c.blue, 22);
      text(copy.install, 800, 690, 29, c.white, 500, 'center', true);
      text(copy.site, 800, 792, 29, c.muted, 500, 'center');
    },
    reduced,
  );
}
