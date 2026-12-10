<script setup lang="ts">
import { withBase } from 'vitepress';
import { onBeforeUnmount, ref, useTemplateRef } from 'vue';
import { demoCopy } from '../demo-copy';
const props = defineProps<{ kind: 'quiz' | 'explainer'; hero?: boolean }>();
const frame = useTemplateRef<HTMLIFrameElement>('frame');
const contentHeight = ref<number>();
let observer: ResizeObserver | undefined;

function fitWalkthrough() {
  observer?.disconnect();
  if (props.kind !== 'explainer') return;
  const content = frame.value?.contentDocument?.querySelector('main');
  if (!content) return;
  const measure = () => {
    const borderHeight = frame.value!.offsetHeight - frame.value!.clientHeight;
    contentHeight.value = Math.ceil(content.getBoundingClientRect().height + borderHeight);
  };
  observer = new ResizeObserver(measure);
  observer.observe(content);
  measure();
}
onBeforeUnmount(() => observer?.disconnect());
</script>
<template>
  <figure class="product-demo" :class="{ 'hero-demo': hero }">
    <iframe
      ref="frame"
      :style="contentHeight ? { height: `${contentHeight}px` } : undefined"
      @load="fitWalkthrough"
      :src="withBase(`/demos/index.html?kind=${kind}`)"
      :title="demoCopy[kind].title"
      :class="kind"
      :loading="hero ? 'eager' : 'lazy'"
      allow="fullscreen"
    />
    <figcaption>
      {{ demoCopy[kind].caption }}
      <a
        v-if="kind === 'quiz'"
        :href="withBase(`/demos/index.html?kind=${kind}`)"
        target="_blank"
        rel="noopener"
        >{{ demoCopy.open }}</a
      >
    </figcaption>
    <a v-if="hero" class="try-quiz" :href="withBase('/guide/quizzes#try-a-quiz')">{{
      demoCopy.tryQuiz
    }}</a>
  </figure>
</template>
<style scoped>
.product-demo {
  margin: 2rem 0;
}
iframe {
  display: block;
  width: 100%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: #fff;
}
.explainer {
  height: 560px;
}
.quiz {
  height: 720px;
}
figcaption {
  margin-top: 0.75rem;
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
@media (max-width: 640px) {
  .explainer {
    height: 420px;
  }
}
.hero-demo {
  margin: 0;
  text-align: left;
}
.hero-demo .explainer {
  height: 460px;
}
.try-quiz {
  display: inline-block;
  margin-top: 0.75rem;
  color: var(--vp-c-brand-1);
  font-size: 0.875rem;
  font-weight: 600;
}
</style>
