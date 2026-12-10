import { copy } from './messages.js';
import { createFilm, duration, chapters } from './timeline.js';
const node = (tag, className, text) => {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
};
document.title = copy.title;
const root = document.querySelector('#app');
root.append(
  node('p', 'eyebrow', copy.eyebrow),
  node('h1', '', copy.pageTitle),
  node('p', 'intro', copy.description),
);
const canvas = node('canvas', 'film');
canvas.setAttribute('role', 'img');
canvas.setAttribute('aria-label', copy.canvas);
root.append(canvas);
const controls = node('div', 'controls');
const play = node('button', 'primary', copy.play),
  replay = node('button', '', copy.replay),
  download = node('button', 'download', copy.export);
const seek = node('input', 'seek');
seek.type = 'range';
seek.min = '0';
seek.max = String(duration);
seek.step = '.01';
seek.value = '0';
seek.setAttribute('aria-label', copy.position);
const clock = node('output', 'clock');
controls.append(play, replay, seek, clock, download);
root.append(controls);
const select = node('select', 'chapters');
select.setAttribute('aria-label', copy.chapters);
chapters.forEach((s) => {
  const option = node('option', '', `${String(s.start).padStart(2, '0')}s · ${s.label}`);
  option.value = String(s.start);
  select.append(option);
});
root.append(select, node('p', 'note', copy.note));
const status = node('p', 'note');
status.setAttribute('role', 'status');
root.append(status);
const film = await createFilm(canvas);
let seconds = 0,
  playing = false,
  last = 0,
  recording = false,
  recorder;
function timeLabel(n) {
  return `0:${String(Math.floor(n)).padStart(2, '0')}`;
}
function render() {
  film.draw(seconds);
  seek.value = String(seconds);
  clock.textContent = `${timeLabel(seconds)} / ${timeLabel(duration)}`;
  play.textContent = playing ? copy.pause : copy.play;
  select.value = String(chapters.findLast((s) => seconds >= s.start).start);
}
function setTime(value) {
  seconds = Math.max(0, Math.min(duration, value));
  render();
}
function tick(now) {
  if (playing) {
    seconds = Math.min(duration, seconds + Math.max(0, now - last) / 1000);
    if (seconds >= duration) {
      playing = false;
      if (recording) recorder.stop();
    }
    render();
  }
  last = now;
  requestAnimationFrame(tick);
}
play.onclick = () => {
  if (seconds >= duration) seconds = 0;
  playing = !playing;
  render();
};
replay.onclick = () => {
  seconds = 0;
  playing = true;
  render();
};
seek.oninput = () => setTime(Number(seek.value));
select.onchange = () => setTime(Number(select.value));
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !recording) {
    playing = false;
    render();
  }
});
async function exportVideo() {
  const mime = ['video/mp4;codecs=avc1.420028', 'video/mp4', 'video/webm;codecs=vp9'].find((type) =>
    MediaRecorder.isTypeSupported(type),
  );
  if (!mime) {
    status.textContent = copy.exportFailed;
    return;
  }
  recording = true;
  seconds = 0;
  playing = false;
  render();
  const stream = canvas.captureStream(30),
    chunks = [];
  recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8_000_000 });
  recorder.ondataavailable = (e) => {
    if (e.data.size) chunks.push(e.data);
  };
  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: mime }),
      url = URL.createObjectURL(blob),
      anchor = node('a', '');
    anchor.href = url;
    anchor.download = `code-comprehension-launch-48s.${mime.includes('mp4') ? 'mp4' : 'webm'}`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    stream.getTracks().forEach((track) => track.stop());
    recording = false;
    [play, replay, seek, select, download].forEach((el) => (el.disabled = false));
    status.textContent = '';
    render();
  };
  [play, replay, seek, select, download].forEach((el) => (el.disabled = true));
  status.textContent = copy.exporting;
  recorder.start();
  last = performance.now();
  playing = true;
}
download.onclick = exportVideo;
window.prototype = {
  seek: setTime,
  exportVideo,
  get duration() {
    return duration;
  },
};
render();
requestAnimationFrame(tick);
