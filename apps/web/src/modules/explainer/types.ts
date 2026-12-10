import type { colorTokens, numberTokens } from './theme.ts';
import type { ExplainerScene } from '@code-comprehension/quiz-contract';
import type { explainerStates } from './state.ts';

export type ExplainerTheme = Readonly<
  Record<keyof typeof colorTokens, string> & Record<keyof typeof numberTokens, number>
>;

export type PlayerEvents = {
  ready: () => void;
  failed: () => void;
  frame: (seconds: number) => void;
  playing: (value: boolean) => void;
};

export type SceneBeat = ExplainerScene['beats'][number];

export type NodePlacement = { x: number; width: number; height: number };

export type ExplainerState = (typeof explainerStates)[keyof typeof explainerStates];
