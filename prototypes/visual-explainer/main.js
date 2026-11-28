import './style.css';
import { copy } from './messages.js';
import { createMusic } from './music.js';
const DURATION_SECONDS = 36;
const STAGE_STARTS = [0, 7, 13, 22, 28];
const byId = (id) => document.getElementById(id);
const music = createMusic();
let seconds = 0;
let playing = false;
let previousTime;
let frame;
let audioGeneration = 0;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function setText(id, text) {
  byId(id).textContent = text;
}
function initialise() {
  document.title = copy.title;
  for (const id of [
    'eyebrow',
    'title',
    'subtitle',
    'browser',
    'runtime',
    'agent',
    'question',
    'essentials',
    'summary',
    'note',
    'replay',
  ])
    setText(id, copy[id]);
  setText('music-label', copy.music);
  setText('feedback-title', copy.feedback);
  setText('feedback-detail', copy.detail);
  byId('timeline').setAttribute('aria-label', copy.timeline);
  byId('play').addEventListener('click', () => setPlaying(!playing));
  byId('replay').addEventListener('click', () => {
    seconds = 0;
    setPlaying(true);
  });
  byId('timeline').addEventListener('input', (event) => {
    seconds = Number(event.target.value);
    render();
  });
  byId('music').addEventListener('change', syncMusic);
  window.addEventListener('pagehide', dispose);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) setPlaying(false);
  });
  render();
  frame = requestAnimationFrame(tick);
}
async function syncMusic() {
  const generation = ++audioGeneration;
  if (!playing || !byId('music').checked) {
    music.stop();
    return;
  }
  try {
    await music.start();
    if (generation !== audioGeneration && (!playing || !byId('music').checked))
      music.stop();
  } catch {
    byId('music').checked = false;
    setText('notice', copy.unavailable);
  }
}
function setPlaying(value) {
  if (value && seconds >= DURATION_SECONDS) seconds = 0;
  playing = value;
  previousTime = undefined;
  void syncMusic();
  render();
}
function render() {
  const stage = STAGE_STARTS.findLastIndex((start) => seconds >= start);
  document.querySelector('.film').dataset.stage = stage;
  setText('chapter', `0${stage + 1} / 05`);
  setText('scene-title', copy.stages[stage][0]);
  setText('caption', copy.stages[stage][1]);
  const characters = reducedMotion.matches
    ? copy.answer.length
    : Math.floor(Math.min(1, seconds / 5) * copy.answer.length);
  setText('answer', copy.answer.slice(0, characters));
  setText(
    'submit',
    stage === 0 ? copy.submit : stage < 4 ? copy.reviewing : copy.evidence,
  );
  setText('play', playing ? copy.pause : copy.play);
  byId('timeline').value = seconds;
  setText('time', `0:${String(Math.floor(seconds)).padStart(2, '0')} / 0:36`);
  const progress =
    stage === 1 ? (seconds - 7) / 6 : stage === 3 ? 1 - (seconds - 22) / 6 : 0;
  for (const id of ['packet', 'packet-two'])
    byId(id).style.transform =
      `translateX(${reducedMotion.matches ? 0 : progress * 55}px)`;
}
function tick(now) {
  if (playing && previousTime !== undefined) {
    seconds = Math.min(DURATION_SECONDS, seconds + (now - previousTime) / 1000);
    if (seconds >= DURATION_SECONDS) setPlaying(false);
    render();
  }
  previousTime = now;
  frame = requestAnimationFrame(tick);
}
function dispose() {
  cancelAnimationFrame(frame);
  music.dispose();
}
initialise();
