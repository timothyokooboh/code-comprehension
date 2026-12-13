<script setup lang="ts">
import { quizSchema, explainerSchema } from '@code-comprehension/quiz-contract';
import QuizForm from '../src/modules/quiz/components/QuizForm.vue';
import ExplainerPlayer from '../src/modules/explainer/components/ExplainerPlayer.vue';
import quizData from './quiz.json';
import explainerData from './explainer.json';

const isQuiz = new URLSearchParams(window.location.search).get('kind') === 'quiz';
const quiz = quizSchema.parse(quizData);
const explainer = explainerSchema.parse(explainerData);
</script>

<template>
  <main>
    <QuizForm v-if="isQuiz" :quiz="quiz" />
    <ExplainerPlayer v-else :data="explainer" />
  </main>
</template>
