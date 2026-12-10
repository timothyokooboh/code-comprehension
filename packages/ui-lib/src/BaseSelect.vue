<script setup lang="ts">
import {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@ui-sdk/vue/select';
defineOptions({ inheritAttrs: false });
defineProps<{
  modelValue: string;
  label: string;
  options: { value: string; label: string }[];
  disabled?: boolean;
  name?: string;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();
function change(value: string | null) {
  if (value !== null) emit('update:modelValue', value);
}
</script>
<template>
  <Select
    virtual-focus
    :value="modelValue"
    :items="options"
    :disabled="disabled"
    :name="name"
    @value-change="change"
  >
    <SelectLabel>{{ label }}</SelectLabel>
    <SelectTrigger v-bind="$attrs" class="base-select-trigger">
      <SelectValue class="base-select-value" /><span aria-hidden="true">⌄</span>
    </SelectTrigger>
    <SelectContent keep-mounted class="base-select-content">
      <SelectItem
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        class="base-select-option"
        >{{ option.label }}</SelectItem
      >
    </SelectContent>
  </Select>
</template>
<style>
@layer components {
  .base-select-trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-control-gap);
    min-width: 0;
    flex: 1;
    padding: var(--spacing-select);
    background: var(--color-canvas);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-control-soft);
    cursor: pointer;
  }
  .base-select-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .base-select-trigger:disabled {
    cursor: not-allowed;
    opacity: var(--control-disabled-opacity);
  }
  .base-select-trigger:focus-visible {
    outline: var(--focus-width) solid var(--color-ink);
    outline-offset: var(--focus-offset);
  }
  .base-select-content {
    min-width: var(--anchor-width);
    max-width: calc(100vw - 2rem);
    max-height: min(var(--select-max-height), var(--available-height, var(--select-max-height)));
    overflow: auto;
    padding: var(--spacing-control-y);
    background: var(--color-canvas);
    color: var(--color-ink);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-panel);
    box-shadow: var(--shadow-dialog);
  }
  .base-select-option {
    padding: var(--spacing-control-y) var(--spacing-control-x);
    cursor: pointer;
    border-radius: var(--radius-control);
    overflow-wrap: anywhere;
  }
  .base-select-option[data-highlighted] {
    background: var(--color-accent-soft);
    outline: 1px solid var(--color-ink);
    outline-offset: -1px;
  }
  .base-select-option[data-selected] {
    font-weight: var(--font-weight-control);
  }
}
</style>
