export const connectionTimeoutMs = 5_000;

export const runtimeErrorCodes = {
  unavailable: 'runtime_unavailable',
  invalidResponse: 'runtime_invalid_response',
  notReady: 'runtime_not_ready',
} as const;

export const connectionStates = {
  connecting: 'connecting',
  connected: 'connected',
  failed: 'failed',
} as const;
