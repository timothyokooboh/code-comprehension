import {
  inject,
  provide,
  computed,
  type ComputedRef,
  type InjectionKey,
} from 'vue';
import type { CodeEvidence } from '@code-comprehension/quiz-contract';
const evidenceContext: InjectionKey<ComputedRef<readonly CodeEvidence[]>> =
  Symbol('code-evidence');
export function provideCodeEvidence(
  getEvidence: () => readonly CodeEvidence[] | undefined,
) {
  provide(
    evidenceContext,
    computed(() => getEvidence() ?? []),
  );
}
export function useCodeEvidence() {
  return inject(
    evidenceContext,
    computed(() => []),
  );
}
