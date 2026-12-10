import type { Recognition, SpeechError } from './types.ts';
export const speechStates = {
  idle: 'idle',
  requesting: 'requesting',
  listening: 'listening',
  stopping: 'stopping',
} as const;
export const speechErrors = {
  unsupported: 'unsupported',
  permission: 'permission',
  microphone: 'microphone',
  network: 'network',
  empty: 'empty',
  interrupted: 'interrupted',
  failed: 'failed',
  limit: 'limit',
} as const;

export function recognitionConstructor(): (new () => Recognition) | undefined {
  const browser = window as unknown as {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  };
  return browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
}
export function recognitionError(code: string): SpeechError {
  if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'NotAllowedError')
    return speechErrors.permission;
  if (code === 'audio-capture' || code === 'NotFoundError' || code === 'NotReadableError')
    return speechErrors.microphone;
  if (code === 'network') return speechErrors.network;
  if (code === 'no-speech') return speechErrors.empty;
  return speechErrors.failed;
}
export function appendTranscript(answer: string, transcript: string) {
  return answer + (answer && !/\s$/.test(answer) ? ' ' : '') + transcript.trim();
}
