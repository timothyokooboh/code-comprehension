<script setup lang="ts">
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@ui-sdk/vue/dialog';
import { computed, useId, nextTick } from 'vue';
import BaseButton from './BaseButton.vue';
import { useDialogMotion } from './useDialogMotion';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    open: boolean;
    title: string;
    closeLabel: string;
    description?: string;
    wide?: boolean;
    inset?: boolean;
    transitionName?: string;
    animated?: boolean;
  }>(),
  { inset: true, animated: true },
);

const emit = defineEmits<{ 'update:open': [open: boolean] }>();
const id = useId();
const closeId = `${id}-close`;
let trigger: HTMLElement | null = null;

async function updateOpen(value: boolean) {
  emit('update:open', value);
  await nextTick();
}

const { change } = useDialogMotion(updateOpen);

function openDialog(event: MouseEvent) {
  trigger = event.currentTarget instanceof HTMLElement ? event.currentTarget : null;
  void change(true, props.animated ? event : undefined);
}

function closeDialog(event?: MouseEvent) {
  void change(false, props.animated ? event : undefined);
}

function requested(next: boolean, details: { cancel(): void; event?: Event }) {
  details.cancel();
  void change(next, props.animated ? details.event : undefined);
}

const triggerAttributes = computed(() => ({
  'aria-haspopup': 'dialog' as const,
  'aria-controls': id,
  'aria-expanded': props.open,
  onClick: openDialog,
}));

function restoreFocus() {
  return trigger;
}
</script>

<template>
  <Dialog
    :open="open"
    :close-on-outside-press="true"
    presentation="dialog"
    @open-change="requested"
  >
    <slot name="trigger" :attributes="triggerAttributes" :expanded="open" />
    <DialogContent
      keep-mounted
      v-bind="$attrs"
      :id="id"
      :initial-focus="`#${closeId}`"
      :final-focus="restoreFocus"
      class="base-dialog"
      :data-wide="wide || undefined"
      :data-inset="inset || undefined"
    >
      <header class="base-dialog-header">
        <div class="base-dialog-heading">
          <slot name="eyebrow" />
          <DialogTitle class="base-dialog-title"
            ><slot name="title">{{ title }}</slot></DialogTitle
          >
        </div>
        <BaseButton
          :id="closeId"
          icon
          :aria-label="closeLabel"
          :title="closeLabel"
          @click="closeDialog"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </BaseButton>
      </header>
      <DialogDescription v-if="description" class="base-dialog-description">{{
        description
      }}</DialogDescription>
      <div class="base-dialog-content" :style="{ viewTransitionName: transitionName ?? 'none' }">
        <slot :expanded="open" />
      </div>
    </DialogContent>
  </Dialog>
</template>

<style>
@layer components {
  .base-dialog {
    position: fixed;
    inset: 0;
    height: fit-content;
    margin: auto;
    width: min(60rem, calc(100vw - 2rem));
    max-height: calc(100dvh - 2rem);
    padding: 0;
    overflow: auto;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-dialog);
    background: var(--color-canvas);
    color: var(--color-ink);
    box-shadow: var(--shadow-dialog);
  }

  .base-dialog[data-wide] {
    width: min(90vw, 80rem);
  }

  .base-dialog::backdrop {
    background: var(--color-backdrop);
  }

  .base-dialog-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--spacing-control-x);
    padding: var(--spacing-dialog);
    border-bottom: 1px solid var(--color-line);
  }

  .base-dialog-heading {
    min-width: 0;
  }

  .base-dialog-title {
    font-weight: var(--font-weight-control);
    overflow-wrap: anywhere;
  }

  .base-dialog-description {
    padding: var(--spacing-dialog);
  }

  .base-dialog[data-inset] .base-dialog-content {
    padding: var(--spacing-dialog);
  }
}
</style>
