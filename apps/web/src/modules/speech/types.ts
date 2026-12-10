import type { speechErrors, speechStates } from './recognition.ts';

export type SpeechError = (typeof speechErrors)[keyof typeof speechErrors];

export type SpeechState = (typeof speechStates)[keyof typeof speechStates];

export type RecognitionResult = { isFinal: boolean; 0: { transcript: string } };

export interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  unspokenPunctuation?: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onresult: ((event: { results: ArrayLike<RecognitionResult> }) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
