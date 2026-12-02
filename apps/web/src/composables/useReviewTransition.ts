import { interruptViewTransition, startViewTransition } from '@code-comprehension/ui-lib';
import { nextTick, onScopeDispose } from 'vue';

const reviewLayoutQuery = '(min-width: 1280px) and (prefers-reduced-motion: no-preference)';

export function useReviewTransition() {
  let active: ViewTransition | undefined;

  async function updateReview(update: () => void, animate: boolean) {
    interruptViewTransition();
    if (!animate || !document.startViewTransition || !matchMedia(reviewLayoutQuery).matches) {
      update();
      await nextTick();
      return;
    }
    const transition = startViewTransition(async () => {
      update();
      await nextTick();
    });
    active = transition;
    // A skipped snapshot must never prevent the underlying assessment update.
    void transition.ready.catch(() => {});
    try {
      await transition.finished;
    } finally {
      if (active === transition) active = undefined;
    }
  }

  onScopeDispose(() => active?.skipTransition());
  return { updateReview };
}
