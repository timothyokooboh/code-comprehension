import type { runtimeReadyStatus } from './constants.ts';

export interface RuntimeStatus {
  name: string;
  status: typeof runtimeReadyStatus;
}
