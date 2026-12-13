<script setup lang="ts">
import { playbackSpeeds, seekStepSeconds } from '../constants.ts';

import { BaseButton, BaseSelect, BaseSlider } from '@code-comprehension/ui-lib';
import { explainerStates } from '../constants.ts';
import { computed, ref } from 'vue';
import {
  explainerChapters,
  explainerDuration,
  type Explainer,
} from '@code-comprehension/quiz-contract';
import { usePlayer } from '../composables/usePlayer';
import { explainerMessages as copy } from '../../../shared/locales/explainer.en.ts';

const props = defineProps<{ data: Explainer }>();
const container = ref<HTMLElement | null>(null);

const { speed, setSpeed, status, seconds, playing, seek, toggle, replay, connect } = usePlayer(
  container,
  props.data,
);

const speedOptions = playbackSpeeds.map((value) => ({
  value: String(value),
  label: copy.speedOption(value),
}));

const duration = explainerDuration(props.data);
const chapters = explainerChapters(props.data);

const currentChapter = computed(
  () =>
    chapters.findLast((chapter) => seconds.value >= chapter.start)?.scene.id ??
    chapters[0]!.scene.id,
);

const chapterOptions = chapters.map((chapter) => ({
  value: chapter.scene.id,
  label: chapter.scene.title,
}));

function seekChapter(id: string) {
  const chapter = chapters.find((chapter) => chapter.scene.id === id);

  if (chapter) seek(chapter.start);
}
</script>

<template>
  <section class="player" :aria-label="copy.silent">
    <div class="player-visual">
      <div ref="container" class="frame" role="img" :aria-label="copy.canvas" />

      <p v-if="status === explainerStates.loading" class="player-loading" role="status">
        {{ copy.loading }}
      </p>
    </div>

    <div v-if="status === explainerStates.failed" role="alert">
      {{ copy.renderFailed }}
      <BaseButton variant="secondary" @click="connect">{{ copy.retry }}</BaseButton>
    </div>

    <div class="controls">
      <BaseButton
        class="playback-button"
        variant="secondary"
        :aria-label="playing ? copy.pause : copy.play"
        :title="playing ? copy.pause : copy.play"
        :disabled="status !== explainerStates.ready"
        @click="toggle"
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path v-if="playing" d="M6 4h4v16H6zM14 4h4v16h-4z" />
          <path v-else d="m7 4 14 8-14 8z" />
        </svg>
        <span class="button-label">{{ playing ? copy.pause : copy.play }}</span>
      </BaseButton>
      <BaseButton
        class="playback-button"
        variant="secondary"
        :aria-label="copy.replay"
        :title="copy.replay"
        :disabled="status !== explainerStates.ready"
        @click="replay"
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 10a9 9 0 1 1 1 7M3 4v6h6" />
        </svg>
        <span class="button-label">{{ copy.replay }}</span>
      </BaseButton>
      <BaseSlider
        class="timeline"
        :label="copy.position"
        :min="0"
        :max="duration"
        :step="seekStepSeconds"
        :model-value="seconds"
        :disabled="status !== explainerStates.ready"
        @update:model-value="seek"
      />
      <output>{{ copy.time(seconds, duration) }}</output>
    </div>

    <div class="playback-speed">
      <BaseSelect
        :label="copy.speed"
        :model-value="String(speed)"
        :options="speedOptions"
        :disabled="status !== explainerStates.ready"
        @update:model-value="setSpeed"
      />
    </div>

    <div class="chapters">
      <BaseSelect
        :label="copy.chapters"
        :model-value="currentChapter"
        :options="chapterOptions"
        :disabled="status !== explainerStates.ready"
        @update:model-value="seekChapter"
      />
    </div>
  </section>
</template>

<style scoped>
.player {
  container-type: inline-size;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-player);
  overflow: hidden;
  background: var(--color-flow-background);
}

.player-visual {
  position: relative;
}

.player-loading {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  padding: 16px;
  text-align: center;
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

.playback-speed {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 16px;
}

.playback-speed :deep(.base-select-trigger) {
  flex: 0 0 auto;
  min-width: 5rem;
}

.controls,
.chapters {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  flex-wrap: wrap;
}

output {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

@container (max-width: 600px) {
  .controls {
    display: grid;
    grid-template-columns: 44px 44px minmax(0, 1fr) auto;
    gap: 8px;
    padding: 4px 12px;
  }

  .playback-button {
    width: 44px;
    height: 44px;
    padding: 0;
  }

  .button-label {
    display: none;
  }

  .timeline {
    min-width: 0;
  }

  output {
    font-size: 12px;
  }

  .chapters {
    flex-wrap: nowrap;
    gap: 8px;
    padding: 4px 12px 12px;
    font-size: 12px;
  }

  .chapters :deep(.base-select-trigger) {
    min-height: 44px;
    padding: 8px 10px;
  }
}
</style>
