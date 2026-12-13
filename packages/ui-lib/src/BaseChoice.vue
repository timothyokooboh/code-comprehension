<script setup lang="ts">
import type { ChoiceTone } from './types.ts';

defineProps<{ tone?: ChoiceTone; disabled?: boolean }>();
</script>

<template>
  <label class="base-choice" :data-tone="tone ?? 'neutral'" :data-disabled="disabled || undefined"
    ><slot
  /></label>
</template>

<style>
@layer components {
  .base-choice {
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-control-gap);
    min-width: 0;
    padding: 0.75rem var(--spacing-control-x);
    background: var(--color-canvas);
    transition:
      border-color var(--motion-control-duration) ease,
      background-color var(--motion-control-duration) ease;
    border: 1px solid var(--color-choice-border);
    border-radius: var(--radius-control);
  }

  .base-choice:not([data-disabled]) {
    cursor: pointer;
  }

  .base-choice[data-tone='selected'] {
    border-color: var(--color-action);
    background: var(--color-accent-soft);
    box-shadow: var(--shadow-selected);
  }

  .base-choice[data-tone='correct'] {
    border-color: var(--color-success);
    background: var(--color-success-soft);
  }

  .base-choice[data-tone='incorrect'] {
    border-color: var(--color-danger);
    background: var(--color-danger-soft);
  }

  @media (prefers-reduced-motion: reduce) {
    .base-choice {
      transition: none;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .base-choice:not([data-disabled]):hover {
      border-color: var(--color-action);
    }
  }
}
</style>
