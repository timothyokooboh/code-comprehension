<script setup lang="ts">
import { RadioGroup } from '@ui-sdk/vue/radio';

defineProps<{ modelValue?: string; name: string; disabled?: boolean }>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

function change(value: string | null) {
  if (value !== null) emit('update:modelValue', value);
}
</script>

<template>
  <RadioGroup :value="modelValue ?? null" :name="name" :disabled="disabled" @value-change="change"
    ><slot
  /></RadioGroup>
</template>
