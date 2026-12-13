<script setup lang="ts">
import { withBase } from 'vitepress';
import { demoCopy } from '../demo-copy';

const copy = demoCopy.launch;
</script>

<template>
  <figure class="launch-video">
    <video
      controls
      playsinline
      muted
      preload="metadata"
      width="1600"
      height="900"
      :poster="withBase('/media/code-comprehension-intro.png')"
      :aria-label="copy.title"
    >
      <source :src="withBase('/media/code-comprehension-intro.mp4')" type="video/mp4" />
      <a :href="withBase('/media/code-comprehension-intro.mp4')">{{ copy.download }}</a>
    </video>
    <figcaption>{{ copy.caption }}</figcaption>
    <a class="try-quiz" :href="withBase('/guide/quizzes#try-a-quiz')">{{ demoCopy.tryQuiz }}</a>
    <details>
      <summary>{{ copy.transcriptTitle }}</summary>
      <p v-for="paragraph in copy.transcript" :key="paragraph">{{ paragraph }}</p>
    </details>
  </figure>
</template>

<style scoped>
.launch-video {
  margin: 0;
  text-align: left;
}

video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: #fff;
}

figcaption,
details {
  margin-top: 0.75rem;
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.try-quiz {
  display: inline-block;
  margin-top: 0.75rem;
  color: var(--vp-c-brand-1);
  font-size: 0.875rem;
  font-weight: 600;
}

summary {
  cursor: pointer;
}

summary:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}

details p {
  margin-top: 0.5rem;
}
</style>
