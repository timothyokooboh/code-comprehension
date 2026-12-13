<script setup lang="ts">
import type { Explainer } from '@code-comprehension/quiz-contract';
import CodeReferences from '../../code-evidence/components/CodeReferences.vue';
import QuestionDiagram from '../../../shared/components/QuestionDiagram.vue';
import ChangeComparison from '../../change/components/ChangeComparison.vue';

defineProps<{ data: Explainer; references: Explainer['companion']['references'] }>();
</script>

<template>
  <div class="essentials-content">
    <p v-for="paragraph in data.companion.paragraphs" :key="paragraph">
      {{ paragraph }}
    </p>
    <QuestionDiagram v-if="data.companion.diagram" :source="data.companion.diagram.source" />
    <CodeReferences :references="references" />
    <ChangeComparison v-if="data.comparison" :comparison="data.comparison" />
  </div>
</template>

<style scoped>
.essentials-content {
  line-height: 1.9;
  color: var(--color-muted);
}

p {
  margin-bottom: 12px;
}
</style>
