<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { explainerStates } from '../explainer/state';
import { computed, ref } from 'vue';
import {
  explainerChapters,
  explainerDuration,
  type Explainer,
} from '@code-comprehension/quiz-contract';
import { usePlayer } from '../explainer/usePlayer';
import { explainerMessages as copy } from '../locales/explainer.en';
const props = defineProps<{ data: Explainer }>();
const container = ref<HTMLElement | null>(null);
const { status, seconds, playing, seek, toggle, replay, connect } = usePlayer(
  container,
  props.data,
);
const duration = explainerDuration(props.data);
const chapters = explainerChapters(props.data);
const currentChapter = computed(
  () =>
    chapters.findLast((chapter) => seconds.value >= chapter.start)?.scene.id ??
    chapters[0]!.scene.id,
);
function seekChapter(event: Event) {
  const chapter = chapters.find(
    (chapter) => chapter.scene.id === (event.target as HTMLSelectElement).value,
  );
  if (chapter) seek(chapter.start);
}
function seekFromInput(event: Event) {
  seek(Number((event.target as HTMLInputElement).value));
}
</script>
<template>
  <section class="player" :aria-label="copy.silent">
    <div ref="container" class="frame" role="img" :aria-label="copy.canvas" />
    <p v-if="status === explainerStates.loading" role="status">
      {{ copy.loading }}
    </p>
    <div v-if="status === explainerStates.failed" role="alert">
      {{ copy.renderFailed }} <BaseButton variant="secondary" @click="connect">{{ copy.retry }}</BaseButton>
    </div>
    <div class="controls">
      <BaseButton variant="secondary" :disabled="status !== explainerStates.ready" @click="toggle">
        {{ playing ? copy.pause : copy.play }}
      </BaseButton>
      <BaseButton variant="secondary" :disabled="status !== explainerStates.ready" @click="replay">
        {{ copy.replay }}
      </BaseButton>
      <input
        :aria-label="copy.position"
        type="range"
        min="0"
        :max="duration"
        step="0.1"
        :value="seconds"
        :disabled="status !== explainerStates.ready"
        @input="seekFromInput"
      />
      <output>{{ copy.time(seconds, duration) }}</output>
    </div>
    <label class="chapters">
      {{ copy.chapters }}
      <select
        :aria-label="copy.chapters"
        :value="currentChapter"
        :disabled="status !== explainerStates.ready"
        @change="seekChapter"
      >
        <option
          v-for="chapter in chapters"
          :key="chapter.scene.id"
          :value="chapter.scene.id"
        >
          {{ chapter.scene.title }}
        </option>
      </select>
    </label>
  </section>
</template>
<style scoped>
.player {
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: hidden;
  background: #fafbf7;
}
.frame {
  aspect-ratio: 8 / 3;
  max-height: 360px;
  margin-inline: auto;
}
.frame :deep(canvas) {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}
.controls,
.chapters {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  flex-wrap: wrap;
}
.chapters select {
  min-width: 0;
  flex: 1;
  padding: 6px;
  background: white;
  border: 1px solid var(--line);
  border-radius: 6px;
}
.controls input {
  flex: 1;
  min-width: 90px;
  accent-color: var(--ink);
}
output {
  font-variant-numeric: tabular-nums;
}
</style>
