<script setup lang="ts">
import { Radio, RadioIndicator } from '@ui-sdk/vue/radio';
import './choice.css';

defineProps<{ value: string; disabled?: boolean }>();
</script>

<template>
  <Radio :value="value" :disabled="disabled" class="base-choice-input base-radio"
    ><RadioIndicator class="base-radio-dot"
  /></Radio>
</template>
