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
      <div class="diagram-preview mt-3">
        <img :src="url" :alt="messages.diagram.title" class="diagram-image" />
        <BaseButton
          v-bind="attributes"
          icon
          class="expand-button"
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
    <img :src="url" :alt="messages.diagram.title" class="expanded-diagram" />
  </BaseDialog>
</template>

<style scoped>
.diagram-preview {
  position: relative;
  padding-top: 2.75rem;
}

.diagram-image {
  display: block;
  max-width: 100%;
}

.expand-button {
  position: absolute;
  top: 0;
  right: 0;
}

.expanded-diagram {
  display: block;
  width: 100%;
  max-height: calc(100dvh - 10rem);
  object-fit: contain;
}
</style>
