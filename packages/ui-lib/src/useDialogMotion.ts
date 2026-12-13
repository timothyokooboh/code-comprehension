import { onScopeDispose } from 'vue';
import { interruptViewTransition, startViewTransition } from './view-transition';

export function useDialogMotion(update: (open: boolean) => Promise<void>) {
  let revision = 0;
  let active: ViewTransition | undefined;

  async function change(open: boolean, event?: Event) {
    const operation = ++revision;
    interruptViewTransition();

    async function apply() {
      if (operation !== revision) return;
      await update(open);
    }

    const animate = event instanceof MouseEvent && event.detail > 0;

    if (
      !animate ||
      !document.startViewTransition ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      await apply();

      return;
    }
    const transition = startViewTransition(apply);
    active = transition;

    try {
      await transition.finished;
    } finally {
      if (active === transition) active = undefined;
    }
  }

  function dispose() {
    revision++;
    active?.skipTransition();
  }

  onScopeDispose(dispose);

  return { change };
}
