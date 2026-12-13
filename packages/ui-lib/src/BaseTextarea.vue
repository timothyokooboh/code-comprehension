<script setup lang="ts">
import { Textarea } from '@ui-sdk/vue/textarea';
import { useTemplateRef } from 'vue';

defineProps<{ modelValue: string; readonly?: boolean; disabled?: boolean; accessory?: boolean }>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();
const element = useTemplateRef<HTMLTextAreaElement>('element');

function focusEnd() {
  const input = element.value;

  if (!input) return;
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}

defineExpose({ focusEnd });
</script>

<template>
  <Textarea
    :value="modelValue"
    :read-only="readonly"
    :disabled="disabled"
    class="base-textarea"
    :data-accessory="accessory || undefined"
    @value-change="emit('update:modelValue', $event)"
  >
    <template #render="{ props }"><textarea v-bind="props" ref="element" /></template>
  </Textarea>
</template>

<style>
@layer components {
  .base-textarea {
    display: block;
    width: 100%;
    height: var(--editor-height);
    resize: none;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-editor);
    background: var(--color-canvas);
    box-shadow: var(--shadow-editor);
    padding: var(--spacing-control-x);
    line-height: var(--editor-line-height);
  }

  .base-textarea[data-accessory] {
    padding-bottom: var(--editor-accessory-space);
  }

  .base-textarea:focus-visible {
    outline: var(--focus-width) solid var(--color-ink);
    outline-offset: var(--focus-offset);
  }
}
</style>
