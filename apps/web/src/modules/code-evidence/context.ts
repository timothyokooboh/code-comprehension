import type { CodeEvidence } from '@code-comprehension/quiz-contract';
import { computed, inject, provide } from 'vue';
import { evidenceContext } from './constants.ts';

export function provideCodeEvidence(getEvidence: () => readonly CodeEvidence[] | undefined) {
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
