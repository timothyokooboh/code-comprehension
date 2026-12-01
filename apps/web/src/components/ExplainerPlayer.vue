<script setup lang="ts">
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
      {{ copy.renderFailed }} <button @click="connect">{{ copy.retry }}</button>
    </div>
    <div class="controls">
      <button :disabled="status !== explainerStates.ready" @click="toggle">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path v-if="playing" d="M6 4h4v16H6zM14 4h4v16h-4z" />
          <path v-else d="m7 4 14 8-14 8z" />
        </svg>
        {{ playing ? copy.pause : copy.play }}
      </button>
      <button :disabled="status !== explainerStates.ready" @click="replay">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 10a9 9 0 1 1 1 7M3 4v6h6" />
        </svg>
        {{ copy.replay }}
      </button>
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
  background: #f4f1ff;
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
  accent-color: #7450cd;
}
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 12px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: white;
}
button:enabled {
  cursor: pointer;
}
button:enabled:hover {
  background: #e5d9ff;
}
button:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 3px;
}
button:disabled {
  opacity: 0.5;
}
output {
  font-variant-numeric: tabular-nums;
}
</style>
