// Original ambient chords; no audio files, services, or model downloads.
const CHORD_SECONDS = 6;
const FADE_SECONDS = 1.5;
const VOICE_GAIN = 0.018;
const CHORDS = [
  [130.81, 164.81, 196],
  [110, 130.81, 164.81],
  [87.31, 130.81, 174.61],
  [98, 146.83, 196],
];
export function createMusic() {
  let context;
  let voices = [];
  function stop() {
    for (const voice of voices) {
      voice.stop();
      voice.disconnect();
    }
    voices = [];
    if (context?.state === 'running') void context.suspend();
  }
  async function start() {
    context ??= new AudioContext();
    await context.resume();
    if (voices.length) return;
    const now = context.currentTime;
    CHORDS.forEach((chord, index) =>
      chord.forEach((frequency) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.frequency.value = frequency;
        oscillator.connect(gain);
        gain.connect(context.destination);
        gain.gain.value = 0;
        for (let cycle = 0; cycle < 3; cycle++) {
          const at = now + (cycle * CHORDS.length + index) * CHORD_SECONDS;
          gain.gain.setValueAtTime(0, at);
          gain.gain.linearRampToValueAtTime(VOICE_GAIN, at + FADE_SECONDS);
          gain.gain.setValueAtTime(
            VOICE_GAIN,
            at + CHORD_SECONDS - FADE_SECONDS,
          );
          gain.gain.linearRampToValueAtTime(0, at + CHORD_SECONDS);
        }
        oscillator.start();
        oscillator.onended = () => gain.disconnect();
        voices.push(oscillator);
      }),
    );
  }
  return {
    start,
    stop,
    dispose() {
      stop();
      void context?.close();
    },
  };
}
