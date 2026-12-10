import { onMounted, onScopeDispose, readonly, ref } from 'vue';
import { diagramErrorCodes, renderDiagram } from '../diagrams/render-diagram';
import type { DiagramState } from '../types.ts';

export const diagramStates = { loading: 'loading', ready: 'ready', failed: 'failed' } as const;

export function useDiagram(source: string) {
  const state = ref<DiagramState>({ status: diagramStates.loading });
  let disposed = false;
  let imageUrl: string | undefined;

  async function render() {
    try {
      const url = await renderDiagram(source);
      if (disposed) {
        URL.revokeObjectURL(url);
        return;
      }
      imageUrl = url;
      state.value = { status: diagramStates.ready, url };
    } catch {
      if (!disposed)
        state.value = { status: diagramStates.failed, errorCode: diagramErrorCodes.renderFailed };
    }
  }

  function dispose() {
    disposed = true;
    if (imageUrl) URL.revokeObjectURL(imageUrl);
  }

  onMounted(render);
  onScopeDispose(dispose);
  return { state: readonly(state) };
}
