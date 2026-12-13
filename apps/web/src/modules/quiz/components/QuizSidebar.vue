<script setup lang="ts">
import { computed, nextTick, useTemplateRef, type DeepReadonly } from 'vue';
import {
  questionTypes,
  reviewStates,
  type Answers,
  type Quiz,
  type QuizResult as AssessmentResult,
  type ReviewSnapshot,
} from '@code-comprehension/quiz-contract';
import { messages } from '../../../shared/locales/en';
import QuizResult from './QuizResult.vue';
import QuizNavigator from './QuizNavigator.vue';
import ChangeComparison from '../../change/components/ChangeComparison.vue';

const props = defineProps<{
  quiz: Quiz;
  hasWritten?: boolean;
  review?: ReviewSnapshot | null;
  retaking?: boolean;
  answers: Answers;
  result: DeepReadonly<AssessmentResult> | null;
  anchorPrefix: string;
}>();

const emit = defineEmits<{ retake: [] }>();
const heading = useTemplateRef('heading');

const entries = computed(() =>
  props.quiz.questions.map((question) => {
    const feedback = props.review?.feedback?.reviews.find(
      (item) => item.questionId === question.id,
    );
    const writtenStatus =
      question.type === questionTypes.written && props.result
        ? feedback
          ? messages.written.verdicts[feedback.verdict]
          : messages.written.states[props.review?.status ?? reviewStates.disconnected].title
        : undefined;

    return {
      anchor: `${props.anchorPrefix}-${question.id}`,
      prompt: question.prompt,
      answered: (props.answers.get(question.id)?.length ?? 0) > 0,
      correct: props.result?.questions.find(({ questionId }) => questionId === question.id)
        ?.correct,
      writtenStatus,
    };
  }),
);

const answeredCount = computed(() => entries.value.filter(({ answered }) => answered).length);

async function restart() {
  emit('retake');
  await nextTick();
  heading.value?.focus();
}
</script>

<template>
  <aside class="workspace-sidebar">
    <div class="sidebar-content">
      <p class="eyebrow">
        {{ result ? messages.workspace.reviewMode : messages.workspace.assessmentMode }}
      </p>
      <h2
        ref="heading"
        tabindex="-1"
        class="mt-3 break-words text-2xl font-medium leading-tight tracking-tight"
      >
        {{ quiz.title }}
      </h2>
      <p class="mt-3 text-sm text-muted">{{ messages.quiz.scope(quiz.scope) }}</p>
      <ChangeComparison v-if="quiz.comparison" :comparison="quiz.comparison" />
      <div v-if="!result" class="my-7">
        <div class="mb-2 flex justify-between gap-2 text-xs font-semibold">
          <span>{{ messages.workspace.progress }}</span>
          <span>{{ messages.workspace.answeredCount(answeredCount, quiz.questions.length) }}</span>
        </div>
        <progress
          :value="answeredCount"
          :max="quiz.questions.length"
          :aria-label="messages.workspace.progress"
          class="quiz-progress"
        />
      </div>
      <QuizResult
        v-if="result"
        :correct="result.correct"
        :total="result.total"
        :percentage="result.percentage"
        :has-written="hasWritten"
        :retaking="retaking"
        @retake="restart"
      />
      <QuizNavigator :entries="entries" class="mt-8" />
    </div>
  </aside>
</template>

<style scoped>
.workspace-sidebar {
  background: var(--color-accent-soft);
  border-radius: var(--radius-panel);
  padding: 1.75rem;
  margin-top: 1.5rem;
  min-width: 0;
}

.quiz-progress {
  display: block;
  width: 100%;
  height: 4px;
  appearance: none;
  border: none;
  background: var(--color-line);
  color: var(--color-ink);
}

.quiz-progress::-webkit-progress-bar {
  background: var(--color-line);
}

.quiz-progress::-webkit-progress-value {
  background: var(--color-action);
}

.quiz-progress::-moz-progress-bar {
  background: var(--color-action);
}

@media (min-width: 1024px) {
  .workspace-sidebar {
    grid-column: 2;
    grid-row: 1;
    align-self: start;
    position: sticky;
    top: 1.5rem;
  }

  .sidebar-content {
    max-height: calc(100vh - 4rem);
    overflow-y: auto;
    padding: 0.25rem;
  }
}
</style>
