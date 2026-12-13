let active: ViewTransition | undefined;

// Document transitions share one visual layer. A new interaction must clear the
// previous snapshot, including keyboard-opened dialogs that do not animate.
export function interruptViewTransition() {
  active?.skipTransition();
  active = undefined;
}

export function startViewTransition(update: () => Promise<void>) {
  interruptViewTransition();
  const transition = document.startViewTransition(update);
  active = transition;
  void transition.ready.catch(() => {});
  void transition.finished
    .finally(() => {
      if (active === transition) active = undefined;
    })
    .catch(() => {});

  return transition;
}
