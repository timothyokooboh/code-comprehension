<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { computed } from 'vue';
import { evidenceKey } from '@code-comprehension/quiz-contract';
import { provideCodeEvidence } from '../../code-evidence/context';
import ExplainerEssentials from './ExplainerEssentials.vue';
import { explainerStates } from '../constants.ts';
import { useExplainer } from '../composables/useExplainer';
import { explainerMessages as copy } from '../../../shared/locales/explainer.en.ts';
import ExplainerVisualTranscript from './ExplainerVisualTranscript.vue';
import ExplainerPlayer from './ExplainerPlayer.vue';

const { data, status, load } = useExplainer();
provideCodeEvidence(() => data.value?.codeEvidence);

const references = computed(() =>
  data.value
    ? [
        ...new Map(
          [
            ...data.value.companion.references,
            ...data.value.scenes.flatMap((scene) => scene.references),
          ].map((reference) => [evidenceKey(reference), reference]),
        ).values(),
      ]
    : [],
);
</script>

<template>
  <article
    class="walkthrough mx-auto w-full max-w-[1460px] px-6 py-7 lg:px-10"
    :class="{
      'walkthrough-loading grid flex-1 place-items-center text-center':
        status === explainerStates.loading,
    }"
  >
    <p v-if="status === explainerStates.loading" class="m-0" role="status">
      {{ copy.loading }}
    </p>

    <div v-else-if="status === explainerStates.failed" role="alert">
      {{ copy.failed }} <BaseButton variant="bare" @click="load">{{ copy.retry }}</BaseButton>
    </div>

    <template v-else-if="data">
      <header class="mb-5">
        <p class="scope mb-3 truncate" :title="data.scope.join(' · ')">
          {{ data.scope.join(' · ') }}
        </p>
        <h2 class="mt-2 mb-4 text-section-title font-heading">{{ data.title }}</h2>
      </header>

      <div class="explainer-workbench grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
        <ExplainerPlayer
          class="walkthrough-player min-w-0 self-start lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1"
          :data="data"
        />
        <section
          class="reading min-w-0 rounded-panel bg-accent-soft p-6 text-control leading-[1.9] text-muted lg:col-start-1 lg:row-start-1 lg:self-start"
        >
          <ExplainerEssentials :data="data" :references="references" />
          <div class="sr-only">
            <h2 class="mt-2 mb-4 text-section-title font-heading">{{ copy.transcript }}</h2>
            <section v-for="scene in data.scenes" :key="scene.id">
              <h3 class="mt-6 mb-3 text-section-subtitle font-heading">{{ scene.title }}</h3>
              <ExplainerVisualTranscript :scene="scene" :evidence="data.codeEvidence" />
              <ul>
                <li v-for="node in scene.nodes" :key="node.id">
                  {{ node.label }}
                </li>
              </ul>

              <ul>
                <li v-for="edge in scene.edges" :key="`${edge.from}-${edge.to}`">
                  {{
                    copy.connection(
                      scene.nodes.find((node) => node.id === edge.from)!.label,
                      scene.nodes.find((node) => node.id === edge.to)!.label,
                    )
                  }}
                </li>
              </ul>

              <template v-for="beat in scene.beats" :key="beat.text">
                <p class="mb-3">{{ beat.text }}</p>

                <template v-if="beat.demo">
                  <p class="mb-3">{{ scene.demo?.title }}</p>

                  <p class="mb-3">{{ beat.demo.body }}</p>

                  <p v-if="beat.demo.action" class="mb-3">{{ beat.demo.action }}</p>

                  <p v-if="beat.demo.result" class="mb-3">{{ beat.demo.result }}</p>
                </template>
              </template>

              <ul>
                <li v-for="reference in scene.references" :key="reference.path">
                  <code class="wrap-anywhere">{{
                    copy.reference(reference.path, reference.line)
                  }}</code>
                </li>
              </ul>
            </section>
          </div>
        </section>
      </div>
    </template>
  </article>
</template>
