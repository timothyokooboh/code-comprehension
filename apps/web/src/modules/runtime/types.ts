import type { connectionStates, runtimeErrorCodes } from './constants.ts';

export type RuntimeErrorCode = (typeof runtimeErrorCodes)[keyof typeof runtimeErrorCodes];

export type ConnectionState =
  | { status: typeof connectionStates.connecting | typeof connectionStates.connected }
  | { status: typeof connectionStates.failed; errorCode: RuntimeErrorCode };
