import { onMounted, onScopeDispose, ref, shallowReadonly } from 'vue';
import { requestQuiz } from '../api/quiz';
import { QuizLoadError } from '../api/quiz-errors';
import { quizLoadErrorCodes, quizLoadStates } from '../constants.ts';
import type { LoadState } from '../types.ts';

export function useQuizLoader() {
  const state = ref<LoadState>({ status: quizLoadStates.loading });
  const controller = new AbortController();

  async function load() {
    try {
      const quiz = await requestQuiz(controller.signal);

      if (!controller.signal.aborted) state.value = { status: quizLoadStates.loaded, quiz };
    } catch (error) {
      if (!controller.signal.aborted)
        state.value = {
          status: quizLoadStates.failed,
          errorCode: error instanceof QuizLoadError ? error.code : quizLoadErrorCodes.unavailable,
        };
    }
  }

  onMounted(load);
  onScopeDispose(() => controller.abort());

  return { state: shallowReadonly(state) };
}
