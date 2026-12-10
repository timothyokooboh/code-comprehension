<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { computed } from 'vue';
import { evidenceKey } from '@code-comprehension/quiz-contract';
import { provideCodeEvidence } from '../../code-evidence/context';
import CodeReferences from '../../code-evidence/components/CodeReferences.vue';
import { explainerStates } from '../constants.ts';
import { useExplainer } from '../composables/useExplainer';
import { explainerMessages as copy } from '../../../shared/locales/explainer.en.ts';
import ExplainerVisualTranscript from './ExplainerVisualTranscript.vue';
import ExplainerPlayer from './ExplainerPlayer.vue';
import QuestionDiagram from '../../../shared/components/QuestionDiagram.vue';
import ChangeComparison from '../../change/components/ChangeComparison.vue';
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
    class="walkthrough"
    :class="{ 'walkthrough-loading': status === explainerStates.loading }"
  >
    <p v-if="status === explainerStates.loading" role="status">
      {{ copy.loading }}
    </p>
    <div v-else-if="status === explainerStates.failed" role="alert">
      {{ copy.failed }} <BaseButton variant="bare" @click="load">{{ copy.retry }}</BaseButton>
    </div>
    <template v-else-if="data">
      <header>
        <p class="scope" :title="data.scope.join(' · ')">
          {{ data.scope.join(' · ') }}
        </p>
        <h2>{{ data.title }}</h2>
      </header>
      <div class="explainer-workbench">
        <ExplainerPlayer class="walkthrough-player" :data="data" />
        <section class="reading">
          <h2>{{ copy.companion }}</h2>
          <p v-for="paragraph in data.companion.paragraphs" :key="paragraph">
            {{ paragraph }}
          </p>
          <QuestionDiagram v-if="data.companion.diagram" :source="data.companion.diagram.source" />
          <CodeReferences :references="references" />
          <ChangeComparison v-if="data.comparison" :comparison="data.comparison" />
          <div class="sr-only">
            <h2>{{ copy.transcript }}</h2>
            <section v-for="scene in data.scenes" :key="scene.id">
              <h3>{{ scene.title }}</h3>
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
                <p>{{ beat.text }}</p>
                <template v-if="beat.demo">
                  <p>{{ scene.demo?.title }}</p>
                  <p>{{ beat.demo.body }}</p>
                  <p v-if="beat.demo.action">{{ beat.demo.action }}</p>
                  <p v-if="beat.demo.result">{{ beat.demo.result }}</p>
                </template>
              </template>
              <ul>
                <li v-for="reference in scene.references" :key="reference.path">
                  <code>{{ copy.reference(reference.path, reference.line) }}</code>
                </li>
              </ul>
            </section>
          </div>
        </section>
      </div>
    </template>
  </article>
</template>
<style scoped>
.walkthrough {
  width: 100%;
  max-width: 1460px;
  padding: 28px 24px;
  margin-inline: auto;
}
.walkthrough-loading {
  flex: 1;
  display: grid;
  place-items: center;
  text-align: center;
}
.walkthrough-loading > p {
  margin: 0;
}
.scope {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
header {
  margin-bottom: 20px;
}
h2 {
  font-size: var(--text-section-title);
  font-weight: var(--font-weight-heading);
  margin-block: 8px 16px;
}
h3 {
  font-size: var(--text-section-subtitle);
  font-weight: var(--font-weight-heading);
  margin-block: 24px 12px;
}
.reading {
  min-width: 0;
  padding: 24px;
  background: var(--color-accent-soft);
  border-radius: var(--radius-panel);
  line-height: 1.9;
  font-size: var(--text-control);
  color: var(--color-muted);
}
p {
  margin-bottom: 12px;
}
code {
  overflow-wrap: anywhere;
}
.explainer-workbench {
  display: grid;
  gap: 2rem;
}
.walkthrough-player {
  min-width: 0;
  align-self: start;
}
.reading > h2 {
  color: var(--color-ink);
  font-size: var(--text-section-subtitle);
}
@media (min-width: 1024px) {
  .walkthrough {
    padding-inline: 40px;
  }
  .explainer-workbench {
    grid-template-columns: 300px minmax(0, 1fr);
  }
  .reading {
    grid-column: 1;
    grid-row: 1;
    align-self: start;
  }
  .walkthrough-player {
    grid-column: 2;
    grid-row: 1;
    position: sticky;
    top: 24px;
  }
}
</style>
