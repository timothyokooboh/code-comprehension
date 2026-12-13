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
  <section
    class="player @container overflow-hidden rounded-player border border-line bg-flow-background"
    :aria-label="copy.silent"
  >
    <div class="player-visual relative">
      <div
        ref="container"
        class="frame mx-auto aspect-[8/3] max-h-[360px]"
        role="img"
        :aria-label="copy.canvas"
      />

      <p
        v-if="status === explainerStates.loading"
        class="player-loading absolute inset-0 m-0 grid place-items-center p-4 text-center"
        role="status"
      >
        {{ copy.loading }}
      </p>
    </div>

    <div v-if="status === explainerStates.failed" role="alert">
      {{ copy.renderFailed }}
      <BaseButton variant="secondary" @click="connect">{{ copy.retry }}</BaseButton>
    </div>

    <div
      class="controls flex flex-wrap items-center gap-3 px-4 py-3 [@container(max-width:600px)]:grid [@container(max-width:600px)]:grid-cols-[44px_44px_minmax(0,1fr)_auto] [@container(max-width:600px)]:gap-2 [@container(max-width:600px)]:px-3 [@container(max-width:600px)]:py-1"
    >
      <BaseButton
        class="playback-button [@container(max-width:600px)]:size-11 [@container(max-width:600px)]:p-0"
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
        <span class="button-label [@container(max-width:600px)]:hidden">{{
          playing ? copy.pause : copy.play
        }}</span>
      </BaseButton>
      <BaseButton
        class="playback-button [@container(max-width:600px)]:size-11 [@container(max-width:600px)]:p-0"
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
        <span class="button-label [@container(max-width:600px)]:hidden">{{ copy.replay }}</span>
      </BaseButton>
      <BaseSlider
        class="timeline [@container(max-width:600px)]:min-w-0"
        :label="copy.position"
        :min="0"
        :max="duration"
        :step="seekStepSeconds"
        :model-value="seconds"
        :disabled="status !== explainerStates.ready"
        @update:model-value="seek"
      />
      <output class="whitespace-nowrap tabular-nums [@container(max-width:600px)]:text-[12px]">{{
        copy.time(seconds, duration)
      }}</output>
    </div>

    <div class="playback-speed flex items-center gap-3 px-4 py-1">
      <BaseSelect
        class="min-w-20 flex-none"
        :label="copy.speed"
        :model-value="String(speed)"
        :options="speedOptions"
        :disabled="status !== explainerStates.ready"
        @update:model-value="setSpeed"
      />
    </div>

    <div
      class="chapters flex flex-wrap items-center gap-3 px-4 py-3 [@container(max-width:600px)]:flex-nowrap [@container(max-width:600px)]:gap-2 [@container(max-width:600px)]:px-3 [@container(max-width:600px)]:pt-1 [@container(max-width:600px)]:pb-3 [@container(max-width:600px)]:text-[12px]"
    >
      <BaseSelect
        class="[@container(max-width:600px)]:min-h-11 [@container(max-width:600px)]:px-2.5 [@container(max-width:600px)]:py-2"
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
/* Motion Canvas owns this element; it is not part of the Vue template. */
.frame :deep(canvas) {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}
</style>
