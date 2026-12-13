export const explainerMessages = {
  codeUnavailable: 'Source excerpt unavailable. Open the supporting reference below.',
  lineLabel: (line: number) => `Line ${line}`,
  selectionLabel: (label: string, count: number) => `${label} · ${count}`,
  loading: 'Loading the walkthrough…',
  failed: 'Unable to load this walkthrough. Check that the CLI is running, then retry.',
  renderFailed: 'The animation could not be displayed. Retry, or read the walkthrough below.',
  retry: 'Retry',
  play: 'Play',
  pause: 'Pause',
  replay: 'Replay',
  position: 'Playback position',
  chapters: 'Chapters',
  speed: 'Speed',
  speedOption: (speed: number) => `${speed}×`,
  expandEssentials: 'Expand essentials',
  closeEssentials: 'Close essentials',
  canvas: 'Animated walkthrough; a text equivalent follows below.',
  companion: 'The essentials',
  transcript: 'Scene-by-scene explanation',
  reference: (path: string, line?: number) => (line ? `${path}:${line}` : path),
  connection: (from: string, to: string) => `${from} → ${to}`,
  silent: 'Silent walkthrough',
  time: (current: number, total: number) => `${formatTime(current)} / ${formatTime(total)}`,
};

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);

  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
