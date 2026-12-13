<script setup lang="ts">
import type { SourceReference } from '@code-comprehension/quiz-contract';
import CodeReference from './CodeReference.vue';

defineProps<{ references: readonly SourceReference[] }>();
</script>

<template>
  <ul class="reference-list mt-2 grid list-none gap-2 p-0">
    <li v-for="(reference, index) in references" :key="index">
      <CodeReference :reference="reference" />
    </li>
  </ul>
</template>
