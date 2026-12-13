<script setup lang="ts">
import {
  BaseRadio,
  BaseRadioGroup,
  BaseCheckbox,
  BaseChoice,
  type ChoiceTone,
} from '@code-comprehension/ui-lib';
import { computed, useId } from 'vue';
import { questionTypes, type McqQuestion } from '@code-comprehension/quiz-contract';
import { messages } from '../../../shared/locales/en';
import QuestionExplanation from './QuestionExplanation.vue';

const props = defineProps<{
  question: McqQuestion;
  number: number;
  selected: readonly string[];
  submitted: boolean;
  locked?: boolean;
}>();

const emit = defineEmits<{ answer: [selection: string[]] }>();
const inputName = useId();

const inputType = computed(() =>
  props.question.type === questionTypes.single ? 'radio' : 'checkbox',
);

const instruction = computed(() => messages.quiz.instructions[props.question.type]);

const correctAnswers = computed(() =>
  props.question.options
    .filter((option) => props.question.correctOptionIds.includes(option.id))
    .map((option) => option.text),
);

const options = computed(() =>
  props.question.options.map((option) => {
    const selected = props.selected.includes(option.id);
    const correct = props.question.correctOptionIds.includes(option.id);
    const incorrect = props.submitted && selected && !correct;
    const highlighted = props.submitted ? correct : selected;
    let feedback = '';

    if (props.submitted && correct) {
      feedback = selected ? messages.quiz.correctSelected : messages.quiz.correctMissed;
    } else if (incorrect) {
      feedback = messages.quiz.incorrectSelected;
    }
    const tone: ChoiceTone = incorrect
      ? 'incorrect'
      : props.submitted && correct
        ? 'correct'
        : highlighted
          ? 'selected'
          : 'neutral';

    return {
      ...option,
      selected,
      feedback,
      tone,
    };
  }),
);

function select(optionId: string) {
  if (props.submitted || props.locked) return;
  const selection =
    props.question.type === questionTypes.single
      ? [optionId]
      : props.selected.includes(optionId)
        ? props.selected.filter((id) => id !== optionId)
        : [...props.selected, optionId];
  emit('answer', selection);
}
</script>

<template>
  <div tabindex="-1" class="question-row" :class="{ 'is-review': submitted }">
    <fieldset
      :style="{ viewTransitionName: `quiz-answers-${inputName}` }"
      class="min-w-0"
      :disabled="submitted || locked"
      :aria-describedby="`${inputName}-hint`"
    >
      <legend
        :id="`${inputName}-label`"
        class="mb-4 text-[1.1875rem] font-medium leading-snug tracking-tight"
      >
        {{ messages.quiz.question(number, question.prompt) }}
      </legend>
      <p :id="`${inputName}-hint`" class="mb-6 font-mono text-xs text-muted">{{ instruction }}</p>
      <component
        :is="inputType === 'radio' ? BaseRadioGroup : 'div'"
        class="answer-options"
        :model-value="selected[0]"
        :name="inputName"
        :disabled="submitted || locked"
        :aria-labelledby="`${inputName}-label`"
        @update:model-value="select"
      >
        <BaseChoice
          v-for="option in options"
          :key="option.id"
          :tone="option.tone"
          :disabled="submitted || locked"
        >
          <BaseRadio
            v-if="inputType === 'radio'"
            :value="option.id"
            :disabled="submitted || locked"
          />
          <BaseCheckbox
            v-else
            :name="inputName"
            :value="option.id"
            :model-value="option.selected"
            :disabled="submitted || locked"
            @update:model-value="select(option.id)"
          />
          <span>
            <span class="block">{{ option.text }}</span>
            <span v-if="option.feedback" class="mt-1 block text-sm font-semibold">{{
              option.feedback
            }}</span>
          </span>
        </BaseChoice>
      </component>
      <p v-if="submitted" class="mt-4 font-medium text-success">
        {{ messages.quiz.correctAnswers(correctAnswers) }}
      </p>
    </fieldset>
    <QuestionExplanation
      v-if="submitted"
      :key="question.id"
      :question="question"
      :number="number"
    />
  </div>
</template>

<style scoped>
.question-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--color-line);
  scroll-margin-top: 2rem;
}

.answer-options {
  display: grid;
  gap: 0.75rem;
}

@media (min-width: 1280px) {
  .is-review {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 3rem;
  }

  .is-review .answer-options {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
