<script setup lang="ts">
import { withBase } from 'vitepress';
import { demoCopy } from '../demo-copy';
defineProps<{ kind: 'quiz' | 'explainer'; hero?: boolean }>();
</script>
<template>
  <figure class="product-demo" :class="{ 'hero-demo': hero }">
    <iframe :src="withBase(`/demos/index.html?kind=${kind}`)" :title="demoCopy[kind].title"
      :class="kind" :loading="hero ? 'eager' : 'lazy'" allow="fullscreen" />
    <figcaption>{{ demoCopy[kind].caption }} <a v-if="kind === 'quiz'" :href="withBase(`/demos/index.html?kind=${kind}`)" target="_blank" rel="noopener">{{ demoCopy.open }}</a></figcaption>
    <a v-if="hero" class="try-quiz" :href="withBase('/guide/quizzes#try-a-quiz')">{{ demoCopy.tryQuiz }}</a>
  </figure>
</template>
<style scoped>
.product-demo { margin: 2rem 0; }
iframe { width: 100%; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: #fff; }
.explainer { height: 560px; }
.quiz { height: 720px; }
figcaption { margin-top: .75rem; font-size: .85rem; line-height: 1.6; color: var(--vp-c-text-2); }
@media (max-width: 640px) { .explainer { height: 420px; } }
.hero-demo { margin: 0; text-align: left; }
.hero-demo .explainer { height: 460px; }
.try-quiz { display: inline-block; margin-top: .75rem; color: var(--vp-c-brand-1); font-size: .875rem; font-weight: 600; }
</style>
