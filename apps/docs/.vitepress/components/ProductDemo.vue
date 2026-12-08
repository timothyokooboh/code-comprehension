<script setup lang="ts">
import { withBase } from 'vitepress';
import { demoCopy } from '../demo-copy';
defineProps<{ kind: 'quiz' | 'explainer' }>();
</script>
<template>
  <figure class="product-demo">
    <iframe :src="withBase(`/demos/index.html?kind=${kind}`)" :title="demoCopy[kind].title"
      :class="kind" loading="lazy" allow="fullscreen" />
    <figcaption>{{ demoCopy[kind].caption }} <a :href="withBase(`/demos/index.html?kind=${kind}`)" target="_blank" rel="noopener">{{ demoCopy.open }}</a></figcaption>
  </figure>
</template>
<style scoped>
.product-demo { margin: 2rem 0; }
iframe { width: 100%; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: #fff; }
.explainer { height: 560px; }
.quiz { height: 720px; }
figcaption { margin-top: .75rem; font-size: .85rem; line-height: 1.6; color: var(--vp-c-text-2); }
@media (max-width: 640px) { .explainer { height: 420px; } }
</style>
