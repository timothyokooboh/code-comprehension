<script setup lang="ts">
import type { SourceReference } from '@code-comprehension/quiz-contract';
import CodeReference from './CodeReference.vue';

defineProps<{ references: readonly SourceReference[] }>();
</script>

<template>
  <ul class="reference-list">
    <li v-for="(reference, index) in references" :key="index">
      <CodeReference :reference="reference" />
    </li>
  </ul>
</template>

<style scoped>
.reference-list {
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  list-style: none;
  padding: 0;
}
</style>
