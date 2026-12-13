<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { ref, useId, watch } from 'vue';
import { provideCodeEvidence } from '../../code-evidence/context';
import { useAssessmentDisplay } from '../composables/useAssessmentDisplay';
import { questionTypes, type Quiz } from '@code-comprehension/quiz-contract';
import { useQuizAttempt } from '../composables/useQuizAttempt';
import { messages } from '../../../shared/locales/en';
import WrittenQuestion from '../../written-review/components/WrittenQuestion.vue';
import { useWrittenReview } from '../../written-review/composables/useWrittenReview';
import QuizQuestion from './QuizQuestion.vue';
import QuizSidebar from './QuizSidebar.vue';
import { useReviewTransition } from '../../../shared/composables/useReviewTransition';

const props = defineProps<{ quiz: Quiz }>();

const {
  assessment,
  attemptId,
  answers,
  result,
  canSubmit,
  answer,
  submit,
  retake,
  restoreReview,
  nextQuestionIds,
} = useQuizAttempt(props.quiz);

provideCodeEvidence(() => assessment.value.codeEvidence);
const { unavailable: displayUnavailable } = useAssessmentDisplay(assessment, attemptId);
const review = useWrittenReview(assessment);

const {
  snapshot: reviewSnapshot,
  busy: reviewBusy,
  error: reviewError,
  locked: reviewLocked,
} = review;

watch(
  reviewSnapshot,
  (snapshot) => {
    if (snapshot) restoreReview(snapshot);
  },
  { immediate: true },
);

async function restart() {
  if (review.enabled) await review.retake(nextQuestionIds());
  else retake();
}

const recordingQuestions = ref(new Set<string>());

function setRecording(id: string, active: boolean) {
  if (active) recordingQuestions.value.add(id);
  else recordingQuestions.value.delete(id);
}

const formId = useId();
const { updateReview } = useReviewTransition();
let pointerSubmission = false;

async function submitReview() {
  const animate = pointerSubmission;
  pointerSubmission = false;

  if (!canSubmit.value || recordingQuestions.value.size) return;

  if (review.enabled && !(await review.submit(answers.value))) return;
  await updateReview(submit, animate);
}
</script>

<template>
  <section
    :aria-label="messages.assessment.label"
    class="quiz-workspace mx-6 mb-8 grid grid-cols-1 gap-6 border-t border-line lg:mx-10 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-10"
  >
    <QuizSidebar
      :quiz="assessment"
      :answers="answers"
      :result="result"
      :anchor-prefix="formId"
      :has-written="review.enabled"
      :review="reviewSnapshot"
      :retaking="reviewBusy"
      @retake="restart"
    />
    <div
      class="workspace-content mx-auto w-full min-w-0 max-w-[60rem] py-6 lg:col-start-1 lg:row-start-1"
    >
      <p v-if="displayUnavailable" role="status" class="mb-4 text-sm">
        {{ messages.quiz.displayUnavailable }}
      </p>

      <div
        class="workspace-caption flex items-center justify-between gap-4 border-b border-line pb-5"
      >
        <span
          class="eyebrow font-mono text-(length:--text-xs) font-medium leading-[1.5] text-muted"
          >{{ result ? messages.workspace.evidence : messages.workspace.prompt }}</span
        >
        <span class="text-xs text-muted">{{
          messages.workspace.questionCount(assessment.questions.length)
        }}</span>
      </div>

      <form :id="formId" @submit.prevent="submitReview">
        <template v-for="(question, index) in assessment.questions" :key="question.id">
          <WrittenQuestion
            v-if="question.type === questionTypes.written"
            :id="`${formId}-${question.id}`"
            :question="question"
            :number="index + 1"
            :answer="answers.get(question.id)?.[0] ?? ''"
            :submitted="result !== null"
            :locked="reviewLocked"
            :status="reviewSnapshot?.status"
            :error="reviewError"
            :feedback="
              reviewSnapshot?.feedback?.reviews.find((item) => item.questionId === question.id)
            "
            @answer="answer(question.id, $event)"
            @recording="setRecording(question.id, $event)"
          />
          <QuizQuestion
            v-else
            :id="`${formId}-${question.id}`"
            :key="question.id"
            :question="question"
            :number="index + 1"
            :selected="answers.get(question.id) ?? []"
            :submitted="result !== null"
            :locked="reviewLocked"
            @answer="answer(question.id, $event)"
          />
        </template>

        <p v-if="reviewError" role="alert" class="mt-4 text-danger">
          {{ messages.written.errors[reviewError] }}
          {{ reviewLocked ? messages.written.retryLocked : '' }}
        </p>

        <div v-if="!result" class="py-7">
          <p class="mb-4 text-sm text-muted">
            {{ recordingQuestions.size ? messages.speech.finishFirst : messages.quiz.submitHint }}
          </p>
          <BaseButton
            :disabled="!canSubmit || reviewBusy || recordingQuestions.size > 0"
            type="submit"
            variant="primary"
            @click="pointerSubmission = $event.detail > 0"
          >
            {{ messages.quiz.submit }}<span aria-hidden="true">↗</span>
          </BaseButton>
        </div>
      </form>
    </div>
  </section>
</template>
