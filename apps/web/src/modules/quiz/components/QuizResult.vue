<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { messages } from '../../../shared/locales/en';

defineProps<{
  correct: number;
  total: number;
  percentage: number;
  hasWritten?: boolean;
  retaking?: boolean;
}>();

const emit = defineEmits<{ retake: [] }>();
</script>

<template>
  <section
    class="mt-7 border-y border-line py-5"
    :aria-label="messages.quiz.resultLabel"
    aria-live="polite"
  >
    <h3 v-if="total > 0" class="text-xl font-semibold tracking-tight">
      {{
        (hasWritten ? messages.written.mcqScore : messages.quiz.score)(correct, total, percentage)
      }}
    </h3>
    <p v-if="!hasWritten" class="mt-2 text-sm leading-6 text-muted">
      {{ correct === total ? messages.quiz.perfect : messages.quiz.reviewHint }}
    </p>

    <p v-else class="mt-2 text-sm leading-6">{{ messages.written.resultHint }}</p>
    <BaseButton
      :disabled="retaking"
      type="button"
      variant="primary"
      class="mt-4 w-full"
      @click="emit('retake')"
    >
      {{ messages.quiz.retake }}
    </BaseButton>
  </section>
</template>
