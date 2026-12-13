export const sampleCount = 64;
export const waveformSize = 48;
export const sampleIntervalMs = 60;
export const unsignedSampleMidpoint = 128;
export const displayGain = 4;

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

export const finishTimeoutMs = 5_000;
export const startupTimeoutMs = 15_000;
