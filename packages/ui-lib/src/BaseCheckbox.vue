<script setup lang="ts">
import { Checkbox, CheckboxIndicator } from '@ui-sdk/vue/checkbox';
import './choice.css';
defineProps<{ modelValue: boolean; disabled?: boolean; value?: string; name?: string }>();
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();
</script>
<template>
  <Checkbox :checked="modelValue" :disabled="disabled" :name="name" :value="value" class="base-choice-input base-checkbox"
    @checked-change="emit('update:modelValue', $event === true)">
    <CheckboxIndicator aria-hidden="true" class="base-checkbox-mark">✓</CheckboxIndicator>
  </Checkbox>
</template>
