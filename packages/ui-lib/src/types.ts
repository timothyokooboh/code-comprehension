export type ChoiceTone = 'neutral' | 'selected' | 'correct' | 'incorrect';

export interface ButtonHandle {
  focus(options?: FocusOptions): void;
}

export type ButtonVariant =
  | 'primary'
  | 'neutral'
  | 'secondary'
  | 'panel'
  | 'outline'
  | 'surface'
  | 'inverse'
  | 'light'
  | 'bare'
  | 'muted';
