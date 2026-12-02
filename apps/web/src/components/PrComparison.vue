<script setup lang="ts">
import type { PrComparison } from '@code-comprehension/quiz-contract';
import { messages } from '../locales/en';

defineProps<{ comparison: PrComparison }>();
</script>

<template>
  <section :aria-label="messages.prComparison.label" class="mt-5 border-y border-line py-4">
    <h3 class="eyebrow">{{ messages.prComparison.label }}</h3>
    <dl class="mt-3 space-y-3 text-xs">
      <div><dt class="text-muted">{{ messages.prComparison.target }}</dt><dd class="mt-1 break-all font-mono">{{ comparison.target }}</dd></div>
      <div><dt class="text-muted">{{ messages.prComparison.baseline }}</dt><dd class="mt-1 break-all font-mono">{{ comparison.baseline }}</dd></div>
      <div><dt class="text-muted">{{ messages.prComparison.uncommitted }}</dt><dd class="mt-1">{{ comparison.includesUncommitted ? messages.prComparison.included : messages.prComparison.none }}</dd></div>
    </dl>
  </section>
</template>
