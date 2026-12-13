<script setup lang="ts">
import { computed } from 'vue';
import { sceneKinds, type Explainer, type ExplainerScene } from '@code-comprehension/quiz-contract';
import { sceneCodeLines } from '../scenes/evidence';
import { explainerMessages as copy } from '../../../shared/locales/explainer.en.ts';

const props = defineProps<{ scene: ExplainerScene; evidence?: Explainer['codeEvidence'] }>();
const lines = computed(() => sceneCodeLines(props.scene, props.evidence));
</script>

<template>
  <template v-if="scene.visual?.kind === sceneKinds.code">
    <pre v-if="lines">{{ lines.map((line) => `${line.line} ${line.text}`).join('\n') }}</pre>
    <p v-else>{{ copy.codeUnavailable }}</p>
  </template>

  <template v-else-if="scene.visual?.kind === sceneKinds.repair">
    <p>{{ scene.visual.label }}</p>

    <p>{{ scene.visual.beforeLabel }}</p>
    <pre>{{ scene.visual.before.join('\n') }}</pre>
    <p>{{ scene.visual.afterLabel }}</p>
    <pre>{{ scene.visual.after.join('\n') }}</pre>
  </template>

  <template v-else-if="scene.visual?.kind === sceneKinds.sampling">
    <p>{{ scene.visual.bankLabel }}</p>

    <ul>
      <li v-for="item in scene.visual.items" :key="item.id">{{ item.label }}</li>
    </ul>
  </template>

  <template v-for="(beat, index) in scene.beats" :key="index">
    <p v-if="beat.visual">{{ beat.visual.annotation }}</p>

    <p v-if="beat.visual?.kind === sceneKinds.code">{{ copy.lineLabel(beat.visual.line) }}</p>

    <template
      v-if="beat.visual?.kind === sceneKinds.sampling && scene.visual?.kind === sceneKinds.sampling"
    >
      <p>{{ scene.visual.selectionLabel }}</p>

      <ul>
        <li v-for="id in beat.visual.selectedIds" :key="id">
          {{ scene.visual.items.find((item) => item.id === id)?.label }}
        </li>
      </ul>
    </template>
  </template>
</template>
