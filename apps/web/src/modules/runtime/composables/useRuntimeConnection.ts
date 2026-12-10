import { onMounted, onScopeDispose, readonly, ref } from 'vue';
import { requestRuntimeStatus } from '../api/runtime';
import { RuntimeConnectionError, runtimeErrorCodes } from '../api/runtime-errors';
import type { ConnectionState } from '../types.ts';

export const connectionStates = {
  connecting: 'connecting',
  connected: 'connected',
  failed: 'failed',
} as const;

export function useRuntimeConnection() {
  const state = ref<ConnectionState>({ status: connectionStates.connecting });
  const controller = new AbortController();

  async function connect() {
    try {
      await requestRuntimeStatus(controller.signal);
      if (!controller.signal.aborted) state.value = { status: connectionStates.connected };
    } catch (error) {
      if (!controller.signal.aborted) {
        state.value = {
          status: connectionStates.failed,
          errorCode:
            error instanceof RuntimeConnectionError ? error.code : runtimeErrorCodes.unavailable,
        };
      }
    }
  }

  onMounted(connect);
  onScopeDispose(() => controller.abort());

  return { state: readonly(state) };
}
