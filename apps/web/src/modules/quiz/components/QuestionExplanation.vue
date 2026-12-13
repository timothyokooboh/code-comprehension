<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { computed, ref, useId } from 'vue';
import type { Question } from '@code-comprehension/quiz-contract';
import { messages } from '../../../shared/locales/en';
import CodeReferences from '../../code-evidence/components/CodeReferences.vue';
import QuestionDiagram from '../../../shared/components/QuestionDiagram.vue';

const props = defineProps<{ question: Question; number: number }>();
const detailed = ref(false);
const explanationId = useId();

const explanation = computed(() =>
  detailed.value ? props.question.explanation.detailed : props.question.explanation.concise,
);

const toggleLabel = computed(() =>
  detailed.value ? messages.explanation.showConcise : messages.explanation.showDetailed,
);

function toggleExplanation() {
  detailed.value = !detailed.value;
}
</script>

<template>
  <section
    :style="{ viewTransitionName: `quiz-evidence-${explanationId}` }"
    :aria-label="messages.explanation.label(number)"
    class="explanation-panel mt-8 border-l-2 border-line pt-6 pl-6 xl:mt-0 xl:pt-0"
  >
    <h3 class="eyebrow font-mono text-(length:--text-xs) font-medium leading-[1.5] text-muted">
      {{ messages.explanation.heading }}
    </h3>
    <p :id="explanationId" class="mt-4 whitespace-pre-wrap text-base leading-7 text-ink">
      {{ explanation }}
    </p>
    <BaseButton
      type="button"
      :aria-controls="explanationId"
      :aria-pressed="detailed"
      variant="outline"
      class="mt-3"
      @click="toggleExplanation"
      >{{ toggleLabel }}</BaseButton
    >
    <h4 class="mt-7 text-sm font-semibold">{{ messages.explanation.references }}</h4>
    <p class="mt-1 text-sm text-muted">{{ messages.explanation.referenceHint }}</p>
    <CodeReferences :references="question.references" />
    <QuestionDiagram
      v-if="question.diagram"
      :key="question.diagram.source"
      :source="question.diagram.source"
    />
  </section>
</template>
