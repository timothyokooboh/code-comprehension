<script setup lang="ts">
import { computed, useId, type DeepReadonly } from 'vue';
import {
  reviewStates,
  type WrittenQuestion,
  type WrittenFeedback,
  type ReviewErrorCode,
  type ReviewSnapshot,
} from '@code-comprehension/quiz-contract';
import CodeReferences from '../../code-evidence/components/CodeReferences.vue';
import WrittenAnswer from './WrittenAnswer.vue';
import { messages } from '../../../shared/locales/en';

const props = defineProps<{
  question: WrittenQuestion;
  number: number;
  answer: string;
  submitted: boolean;
  locked?: boolean;
  error?: ReviewErrorCode | null;
  status?: ReviewSnapshot['status'];
  feedback?: DeepReadonly<WrittenFeedback>;
}>();

const emit = defineEmits<{ answer: [value: string[]]; recording: [active: boolean] }>();
const inputId = useId();

const feedbackReferences = computed(
  () =>
    props.feedback?.references.map(
      (reference) =>
        props.question.references.find(
          (source) =>
            source.path === reference.path &&
            source.line === reference.line &&
            (reference.endLine === undefined || source.endLine === reference.endLine),
        ) ?? reference,
    ) ?? [],
);

const reviewing = computed(() => !props.error && props.status === reviewStates.reviewing);

const stateCopy = computed(
  () => messages.written.states[props.status ?? reviewStates.disconnected],
);

const statusText = computed(() =>
  props.error
    ? messages.written.errors[props.error]
    : !props.submitted
      ? messages.written.pending
      : stateCopy.value.title,
);

const recovery = computed(
  () =>
    Boolean(props.error) ||
    !props.submitted ||
    props.status === reviewStates.disconnected ||
    props.status === reviewStates.failed,
);
</script>

<template>
  <section
    class="written-question scroll-mt-8 border-b border-line py-6"
    tabindex="-1"
    :aria-labelledby="`${inputId}-prompt`"
  >
    <h3 :id="`${inputId}-prompt`" class="text-[1.1875rem] font-medium leading-snug tracking-tight">
      {{ messages.quiz.question(number, question.prompt) }}
    </h3>
    <div
      v-if="submitted || locked"
      class="review-panel mt-5 rounded-control border border-l-4 p-5"
      :class="
        feedback
          ? 'is-complete border-ink bg-surface'
          : recovery
            ? 'needs-recovery border-warning-border bg-warning-soft'
            : 'border-ink bg-accent-soft'
      "
      role="status"
      aria-live="polite"
    >
      <template v-if="feedback">
        <h4 class="font-semibold">{{ messages.written.verdicts[feedback.verdict] }}</h4>
        <p class="mt-2">{{ feedback.summary }}</p>
        <h5 class="mt-4 font-semibold">{{ messages.written.understood }}</h5>
        <p>{{ feedback.understood }}</p>
        <h5 class="mt-4 font-semibold">{{ messages.written.missing }}</h5>
        <p>{{ feedback.missing }}</p>
        <h5 class="mt-4 font-semibold">{{ messages.explanation.references }}</h5>
        <CodeReferences :references="feedbackReferences" />
      </template>

      <template v-else>
        <div class="flex items-center gap-3 font-semibold">
          <span
            v-if="reviewing"
            class="review-spinner size-5 shrink-0 rounded-full border-2 border-current border-r-transparent"
            aria-hidden="true"
          />
          <span
            v-else
            class="waiting-mark grid size-6 place-items-center rounded-full border border-current"
            aria-hidden="true"
            >…</span
          >
          {{ statusText }}
        </div>

        <p class="mt-2 text-sm leading-6">
          {{ submitted ? stateCopy.detail : messages.written.pendingDetail }}
        </p>
      </template>
    </div>
    <WrittenAnswer
      class="mt-6"
      :id="inputId"
      :answer="answer"
      :readonly="submitted || Boolean(locked)"
      @answer="emit('answer', $event)"
      @recording="emit('recording', $event)"
    />
  </section>
</template>

<style scoped>
/* Keep the established review timing and reduced-motion behaviour. */
.review-spinner {
  animation: review-spin var(--motion-review-cycle-duration) linear infinite;
}

@keyframes review-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .review-spinner {
    animation: none;
  }
}
</style>
