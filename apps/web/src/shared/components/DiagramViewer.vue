<script setup lang="ts">
import { BaseButton, BaseDialog } from '@code-comprehension/ui-lib';
import { ref } from 'vue';
import { messages } from '../locales/en';

defineProps<{ url: string }>();
const expanded = ref(false);
</script>

<template>
  <BaseDialog
    v-model:open="expanded"
    :title="messages.diagram.title"
    :close-label="messages.diagram.close"
    :animated="false"
    wide
  >
    <template #trigger="{ attributes }">
      <div class="diagram-preview mt-3 relative pt-11">
        <img :src="url" :alt="messages.diagram.title" class="diagram-image block max-w-full" />
        <BaseButton
          v-bind="attributes"
          icon
          class="expand-button absolute top-0 right-0"
          :aria-label="messages.diagram.expand"
          :title="messages.diagram.expand"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
          >
            <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
          </svg>
        </BaseButton>
      </div>
    </template>
    <img
      :src="url"
      :alt="messages.diagram.title"
      class="expanded-diagram block max-h-[calc(100dvh-10rem)] w-full object-contain"
    />
  </BaseDialog>
</template>
