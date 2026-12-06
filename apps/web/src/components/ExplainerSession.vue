<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { computed } from 'vue';
import { evidenceKey } from '@code-comprehension/quiz-contract';
import { provideCodeEvidence } from '../code-evidence/context';
import CodeReferences from './CodeReferences.vue';
import { explainerStates } from '../explainer/state';
import { useExplainer } from '../explainer/useExplainer';
import { explainerMessages as copy } from '../locales/explainer.en';
import ExplainerVisualTranscript from './ExplainerVisualTranscript.vue';
import ExplainerPlayer from './ExplainerPlayer.vue';
import QuestionDiagram from './QuestionDiagram.vue';
import ChangeComparison from './ChangeComparison.vue';
const { data, status, load } = useExplainer();
provideCodeEvidence(() => data.value?.codeEvidence);
const references = computed(() => data.value ? [...new Map([
  ...data.value.companion.references, ...data.value.scenes.flatMap(scene => scene.references),
].map(reference => [evidenceKey(reference), reference])).values()] : []);
</script>
<template>
  <article class="walkthrough">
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
      <ExplainerPlayer :data="data" />
      <section class="reading">
        <h2>{{ copy.companion }}</h2>
        <p v-for="paragraph in data.companion.paragraphs" :key="paragraph">
          {{ paragraph }}
        </p>
        <QuestionDiagram
          v-if="data.companion.diagram"
          :source="data.companion.diagram.source"
        />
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
                <code>{{
                  copy.reference(reference.path, reference.line)
                }}</code>
              </li>
            </ul>
          </section>
        </div>
      </section>
    </template>
  </article>
</template>
<style scoped>
.walkthrough {
  max-width: 1120px;
  padding: 24px;
  margin-inline: auto;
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
  max-width: 800px;
  margin: 40px auto;
  line-height: 1.7;
}
p {
  margin-bottom: 12px;
}
code {
  overflow-wrap: anywhere;
}
</style>
