<script setup lang="ts">
import type { ChoiceTone } from './choice';
defineProps<{ tone?: ChoiceTone; disabled?: boolean }>();
</script>
<template><label class="base-choice" :data-tone="tone ?? 'neutral'" :data-disabled="disabled || undefined"><slot /></label></template>
<style>
@layer components {
  .base-choice { display: flex; align-items: flex-start; gap: var(--spacing-control-gap); min-width: 0; padding: var(--spacing-control-x); border: 1px solid var(--color-choice-border); border-radius: var(--radius-control); }
  .base-choice:not([data-disabled]) { cursor: pointer; }
  .base-choice[data-tone="selected"] { border-color: var(--color-ink); background: var(--color-accent-soft); box-shadow: var(--shadow-selected); }
  .base-choice[data-tone="correct"] { border-color: var(--color-success); background: var(--color-success-soft); }
  .base-choice[data-tone="incorrect"] { border-color: var(--color-danger); background: var(--color-danger-soft); }
  @media (hover: hover) and (pointer: fine) { .base-choice:not([data-disabled]):hover { border-color: var(--color-ink); } }
}
</style>
