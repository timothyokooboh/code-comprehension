<script setup lang="ts">
import { ref } from 'vue';
import { BaseButton, BaseDialog } from '@code-comprehension/ui-lib';
import type { Explainer } from '@code-comprehension/quiz-contract';
import { explainerMessages as copy } from '../../../shared/locales/explainer.en';
import ExplainerEssentialsContent from './ExplainerEssentialsContent.vue';

defineProps<{ data: Explainer; references: Explainer['companion']['references'] }>();
const expanded = ref(false);
</script>

<template>
  <div class="essentials-heading mb-4 flex items-center justify-between gap-3">
    <h2 class="text-section-subtitle font-heading text-ink">{{ copy.companion }}</h2>
    <BaseDialog
      v-model:open="expanded"
      :title="copy.companion"
      :close-label="copy.closeEssentials"
      :animated="false"
    >
      <template #trigger="{ attributes }">
        <BaseButton
          v-bind="attributes"
          icon
          :aria-label="copy.expandEssentials"
          :title="copy.expandEssentials"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
          >
            <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M3 3l6 6m12-6-6 6M3 21l6-6m12 6-6-6" />
          </svg>
        </BaseButton>
      </template>
      <ExplainerEssentialsContent v-if="expanded" :data="data" :references="references" />
    </BaseDialog>
  </div>
  <ExplainerEssentialsContent :data="data" :references="references" />
</template>
