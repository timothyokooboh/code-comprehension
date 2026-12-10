import type { QuizLoadErrorCode } from '../types.ts';

export class QuizLoadError extends Error {
  readonly code: QuizLoadErrorCode;

  constructor(code: QuizLoadErrorCode, options?: ErrorOptions) {
    super(code, options);
    this.code = code;
    this.name = 'QuizLoadError';
  }
}
