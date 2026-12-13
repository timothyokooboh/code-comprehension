import { type Explainer } from '@code-comprehension/quiz-contract';
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue';
import { requestExplainer } from '../api/explainer';
import { explainerStates } from '../constants.ts';
import { type ExplainerState } from '../types.ts';

export function useExplainer() {
  const data = shallowRef<Explainer>();
  const status = ref<ExplainerState>(explainerStates.loading);
  let request: AbortController | undefined;

  async function load() {
    request?.abort();
    const current = new AbortController();
    request = current;
    status.value = explainerStates.loading;

    try {
      const parsed = await requestExplainer(current.signal);

      if (current.signal.aborted) return;
      data.value = parsed;
      status.value = explainerStates.ready;
    } catch {
      if (!current.signal.aborted) status.value = explainerStates.failed;
    }
  }

  function disconnect() {
    request?.abort();
  }

  onMounted(load);
  onBeforeUnmount(disconnect);

  return { data, status, load };
}
