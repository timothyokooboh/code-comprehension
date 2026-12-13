<script setup lang="ts">
import type { ChangeComparison } from '@code-comprehension/quiz-contract';
import { messages } from '../../../shared/locales/en';

defineProps<{ comparison: ChangeComparison }>();
</script>

<template>
  <section :aria-label="messages.changeComparison.label" class="mt-5 border-y border-line py-4">
    <h3 class="eyebrow font-mono text-(length:--text-xs) font-medium leading-[1.5] text-muted">
      {{ messages.changeComparison.label }}
    </h3>
    <dl class="mt-3 space-y-3 text-xs">
      <div>
        <dt class="text-muted">{{ messages.changeComparison.target }}</dt>
        <dd class="mt-1 break-all font-mono">{{ comparison.target }}</dd>
      </div>
      <div>
        <dt class="text-muted">{{ messages.changeComparison.baseline }}</dt>
        <dd class="mt-1 break-all font-mono">{{ comparison.baseline }}</dd>
      </div>
      <div>
        <dt class="text-muted">{{ messages.changeComparison.uncommitted }}</dt>
        <dd class="mt-1">
          {{
            comparison.includesUncommitted
              ? messages.changeComparison.included
              : messages.changeComparison.none
          }}
        </dd>
      </div>
    </dl>
  </section>
</template>
