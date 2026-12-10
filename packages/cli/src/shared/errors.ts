import type { CliErrorCode } from './types.js';

export class CliError extends Error {
  constructor(
    readonly code: CliErrorCode,
    options?: ErrorOptions,
  ) {
    super(code, options);
    this.name = 'CliError';
  }
}
