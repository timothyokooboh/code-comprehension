<script setup lang="ts">
import { Button } from '@ui-sdk/vue/button';
import { useTemplateRef } from 'vue';
import type { ButtonHandle, ButtonVariant } from './types.ts';

defineOptions({ inheritAttrs: false });

withDefaults(
  defineProps<{
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    variant?: ButtonVariant;
    icon?: boolean;
    round?: boolean;
    compact?: boolean;
    press?: boolean;
  }>(),
  { type: 'button', variant: 'neutral' },
);

const emit = defineEmits<{ click: [event: MouseEvent] }>();
const element = useTemplateRef<HTMLButtonElement>('element');

function focus(options?: FocusOptions) {
  element.value?.focus(options);
}

defineExpose<ButtonHandle>({ focus });
</script>

<template>
  <Button
    v-bind="$attrs"
    :type="type"
    :disabled="disabled"
    pending-announcement=""
    @click="emit('click', $event)"
  >
    <template #render="{ props }">
      <button
        v-bind="props"
        ref="element"
        class="base-button inline-flex items-center justify-center"
        :data-variant="variant"
        :data-icon="icon || undefined"
        :data-round="round || undefined"
        :data-compact="compact || undefined"
        :data-press="press || undefined"
      >
        <slot />
      </button>
    </template>
  </Button>
</template>

<style>
@layer components {
  .base-button {
    gap: var(--spacing-control-gap);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-control);
    padding: var(--spacing-control-y) var(--spacing-control-x);
    background: var(--color-canvas);
    color: var(--color-ink);
    transition:
      background-color var(--motion-control-duration) ease,
      transform var(--motion-control-duration) var(--motion-press-easing);
  }

  .base-button:enabled {
    cursor: pointer;
  }

  .base-button:disabled {
    cursor: not-allowed;
    opacity: var(--control-disabled-opacity);
  }

  .base-button:focus-visible {
    outline: var(--focus-width) solid var(--color-ink);
    outline-offset: var(--focus-offset);
  }

  .base-button[data-variant='primary'] {
    border-color: var(--color-action);
    background: var(--color-action);
    color: var(--color-accent);
    gap: var(--spacing-control-primary-gap);
    padding: var(--spacing-control-primary-y) var(--spacing-control-primary-x);
    font-size: var(--text-control);
    font-weight: var(--font-weight-control);
  }

  .base-button[data-variant='secondary'] {
    padding: var(--spacing-control-secondary-y) var(--spacing-control-secondary-x);
    border-radius: var(--radius-control-soft);
  }

  .base-button[data-variant='panel'] {
    padding: var(--spacing-control-panel-y) var(--spacing-control-panel-x);
    border-radius: var(--radius-panel);
  }

  .base-button[data-variant='outline'] {
    border-color: var(--color-line-strong);
    font-weight: var(--font-weight-control);
  }

  .base-button[data-variant='bare'] {
    border: 0;
    padding: 0;
    border-radius: 0;
    background: transparent;
  }

  .base-button[data-variant='muted'],
  .base-button[data-variant='surface'] {
    background: var(--color-surface);
  }

  .base-button[data-variant='inverse'] {
    border-color: transparent;
    background: var(--color-inverse-action);
    color: var(--color-inverse);
  }

  .base-button[data-variant='inverse']:focus-visible,
  .base-button[data-variant='light']:focus-visible {
    outline-color: var(--color-inverse);
  }

  .base-button[data-variant='light'] {
    border-color: transparent;
  }

  .base-button[data-icon] {
    flex-shrink: 0;
    width: var(--spacing-control-icon);
    height: var(--spacing-control-icon);
    padding: 0;
  }

  .base-button[data-icon] svg:not([width]) {
    width: var(--spacing-control-glyph);
    height: var(--spacing-control-glyph);
  }

  .base-button[data-round] {
    border-radius: 50%;
  }

  .base-button[data-compact] {
    width: var(--spacing-control-icon-compact);
    height: var(--spacing-control-icon-compact);
    font-size: var(--text-icon-close);
    line-height: 1;
  }

  .base-button[data-press]:enabled:active {
    transform: scale(var(--control-press-scale));
  }

  .base-button[data-round][data-press]:enabled:active {
    transform: scale(var(--control-round-press-scale));
  }

  @media (hover: hover) and (pointer: fine) {
    .base-button:not([data-variant='bare']):enabled:hover {
      background: var(--color-surface);
    }

    .base-button[data-variant='secondary']:enabled:hover {
      background: var(--color-accent);
    }

    .base-button[data-variant='primary']:enabled:hover {
      background: var(--color-action-hover);
    }

    .base-button[data-variant='surface']:enabled:hover {
      background: var(--color-accent-soft);
    }

    .base-button[data-variant='inverse']:enabled:hover {
      background: var(--color-inverse-action-hover);
    }

    .base-button[data-variant='light']:enabled:hover {
      background: var(--color-accent);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .base-button {
      transition-duration: var(--motion-reduced-duration);
    }

    .base-button[data-round] {
      transition: none;
    }

    .base-button[data-press]:enabled:active,
    .base-button[data-round][data-press]:enabled:active {
      transform: none;
    }
  }
}
</style>
