<script setup lang="ts">
import { quizSchema, explainerSchema } from '@code-comprehension/quiz-contract';
import QuizForm from '../src/components/QuizForm.vue';
import ExplainerPlayer from '../src/components/ExplainerPlayer.vue';
import quizData from './quiz.json';
import explainerData from './explainer.json';
import { demoCopy } from './copy';
const isQuiz = new URLSearchParams(window.location.search).get('kind') === 'quiz';
const quiz = quizSchema.parse(quizData);
const explainer = explainerSchema.parse(explainerData);
</script>
<template>
  <main>
    <p class="demo-note">{{ demoCopy.note }}</p>
    <QuizForm v-if="isQuiz" :quiz="quiz" />
    <ExplainerPlayer v-else :data="explainer" />
  </main>
</template>
<style scoped>
.demo-note { padding: .75rem 1rem; font-size: .8rem; color: var(--color-muted); }
</style>
