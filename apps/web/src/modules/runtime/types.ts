import type { runtimeErrorCodes } from './api/runtime-errors.ts';
import type { connectionStates } from './composables/useRuntimeConnection.ts';

export type RuntimeErrorCode = (typeof runtimeErrorCodes)[keyof typeof runtimeErrorCodes];

export type ConnectionState =
  | { status: typeof connectionStates.connecting | typeof connectionStates.connected }
  | { status: typeof connectionStates.failed; errorCode: RuntimeErrorCode };
