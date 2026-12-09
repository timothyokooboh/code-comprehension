<script setup lang="ts">
import QuizForm from '../../src/components/QuizForm.vue';
import ExplainerPreview from './ExplainerPreview.vue';
import { quizSchema } from '@code-comprehension/quiz-contract';
import rawQuiz from '../../demos/quiz.json';
import { copy } from './copy';
defineProps<{ surface: string; direction: string }>();
defineEmits<{ quiz: [] }>();
const quiz = quizSchema.parse({ ...rawQuiz, id: 'primitive-design-sample', title: copy.sampleQuizTitle });
</script>
<template>
  <main class="learning-surface">
    <header class="page-heading">
      <p class="eyebrow">{{ copy.architecture }} <span aria-hidden="true">/</span> {{ surface === 'quiz' ? copy.quiz : copy.explainer }}</p>
      <h1>{{ surface === 'quiz' ? copy.quizTitle : copy.explainerTitle }}</h1>
      <p>{{ surface === 'quiz' ? copy.quizSubtitle : copy.explainerSubtitle }}</p>
    </header>
    <QuizForm v-if="surface === 'quiz'" :quiz="quiz" />
    <ExplainerPreview v-else @quiz="$emit('quiz')" />
  </main>
</template>
