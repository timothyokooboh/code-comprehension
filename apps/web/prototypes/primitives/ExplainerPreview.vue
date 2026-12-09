<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { explainerSchema, quizSchema } from '@code-comprehension/quiz-contract';
import ExplainerPlayer from '../../src/components/ExplainerPlayer.vue';
import CodeReferences from '../../src/components/CodeReferences.vue';
import { provideCodeEvidence } from '../../src/code-evidence/context';
import rawExplainer from '../../demos/explainer.json';
import rawQuiz from '../../demos/quiz.json';
import { copy } from './copy';
const data = explainerSchema.parse(rawExplainer);
const quiz = quizSchema.parse(rawQuiz);
provideCodeEvidence(() => quiz.codeEvidence);
defineEmits<{ quiz: [] }>();
</script>
<template>
  <article class="explainer-layout">
    <div class="watch-column">
      <div class="section-label"><span>{{ copy.length }}</span><span>{{ copy.local }}</span></div>
      <ExplainerPlayer :data="data" />
      <div class="next-step"><div><h3>{{ copy.next }}</h3><p>{{ copy.nextDetail }}</p></div><BaseButton variant="primary" @click="$emit('quiz')">{{ copy.practise }}<span aria-hidden="true">→</span></BaseButton></div>
    </div>
    <aside class="essentials">
      <p class="eyebrow">{{ copy.essentials }}</p>
      <h2>{{ data.title }}</h2>
      <p v-for="paragraph in data.companion.paragraphs" :key="paragraph">{{ paragraph }}</p>
      <h3>{{ copy.evidence }}</h3>
      <CodeReferences :references="rawQuiz.questions.flatMap(question => question.references)" />
    </aside>
  </article>
</template>
