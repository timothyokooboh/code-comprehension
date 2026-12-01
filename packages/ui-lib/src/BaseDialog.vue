<script setup lang="ts">
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@ui-sdk/vue/dialog';
import { computed, useId, onScopeDispose } from 'vue';
import BaseButton from './BaseButton.vue';
import { useDialogMotion } from './useDialogMotion';

defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<{
  open: boolean; title: string; closeLabel: string; description?: string;
  wide?: boolean; inset?: boolean; transitionName?: string;
}>(), { inset: true });
const emit = defineEmits<{ 'update:open': [open: boolean] }>();
const id = useId();
const closeId = `${id}-close`;
let trigger: HTMLElement | null = null;
let finishCommit: (() => void) | undefined;
function committed() { finishCommit?.(); finishCommit = undefined; }
// Capture the settled SDK layout, including top-layer placement and focus.
async function updateOpen(value: boolean) {
  committed();
  if (props.open === value) return;
  const completion = new Promise<void>(resolve => { finishCommit = resolve; });
  emit('update:open', value);
  await completion;
}
onScopeDispose(committed);
const { change } = useDialogMotion(updateOpen);
function openDialog(event: MouseEvent) {
  trigger = event.currentTarget instanceof HTMLElement ? event.currentTarget : null;
  void change(true, event);
}
function closeDialog(event?: MouseEvent) { void change(false, event); }
function requested(next: boolean, details: { cancel(): void; event?: Event }) {
  details.cancel();
  void change(next, details.event);
}
const triggerAttributes = computed(() => ({
  'aria-haspopup': 'dialog' as const, 'aria-controls': id, 'aria-expanded': props.open,
  onClick: openDialog,
}));
function restoreFocus() { return trigger; }
</script>
<template>
  <Dialog :open="open" :close-on-outside-press="false" presentation="dialog" @open-change="requested" @open-change-complete="committed">
    <slot name="trigger" :attributes="triggerAttributes" :expanded="open" />
    <DialogContent v-bind="$attrs" :id="id" :initial-focus="`#${closeId}`" :final-focus="restoreFocus"
      class="base-dialog" :data-wide="wide || undefined" :data-inset="inset || undefined"
      :style="{ viewTransitionName: transitionName ?? 'none' }">
      <header class="base-dialog-header">
        <div class="base-dialog-heading">
          <slot name="eyebrow" />
          <DialogTitle class="base-dialog-title"><slot name="title">{{ title }}</slot></DialogTitle>
        </div>
        <BaseButton :id="closeId" icon :aria-label="closeLabel" :title="closeLabel" @click="closeDialog">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </BaseButton>
      </header>
      <DialogDescription v-if="description" class="base-dialog-description">{{ description }}</DialogDescription>
      <div class="base-dialog-content"><slot :expanded="open" /></div>
    </DialogContent>
  </Dialog>
</template>
<style>
@layer components {
  .base-dialog { position: fixed; inset: 0; height: fit-content; margin: auto; width: min(60rem, calc(100vw - 2rem)); max-height: calc(100dvh - 2rem); padding: 0; overflow: auto; border: 1px solid var(--line); border-radius: var(--radius-dialog); background: var(--canvas); color: var(--ink); box-shadow: var(--shadow-dialog); }
  .base-dialog[data-wide] { width: min(90vw, 80rem); }
  .base-dialog::backdrop { background: var(--color-backdrop); }
  .base-dialog-header { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--spacing-control-x); padding: var(--spacing-dialog); border-bottom: 1px solid var(--line); }
  .base-dialog-heading { min-width: 0; }
  .base-dialog-title { font-weight: var(--font-weight-control); overflow-wrap: anywhere; }
  .base-dialog-description { padding: var(--spacing-dialog); }
  .base-dialog[data-inset] .base-dialog-content { padding: var(--spacing-dialog); }
}
</style>
