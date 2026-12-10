<script setup lang="ts">
import { useQuizLoader } from '../composables/useQuizLoader';
import { quizLoadStates } from '../constants.ts';
import { messages } from '../../../shared/locales/en';
import QuizForm from './QuizForm.vue';
import AssessmentEmptyState from '../../../shared/components/AssessmentEmptyState.vue';

const { state } = useQuizLoader();
</script>

<template>
  <p v-if="state.status === quizLoadStates.loading" class="mt-10" role="status">
    {{ messages.quiz.loading }}
  </p>
  <AssessmentEmptyState
    v-else-if="state.status === quizLoadStates.failed"
    :error-code="state.errorCode"
  />
  <template v-else>
    <template v-if="state.quiz">
      <header class="px-6 py-7 lg:px-10">
        <h2 class="text-3xl font-medium tracking-tight">{{ messages.app.quizHeading }}</h2>
        <p class="mt-3 text-sm text-muted">{{ messages.app.quizIntroduction }}</p>
      </header>
      <QuizForm :quiz="state.quiz" />
    </template>
    <AssessmentEmptyState v-else />
  </template>
</template>
