<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { BaseButton } from '@code-comprehension/ui-lib';
import PrototypePicker from './PrototypePicker.vue';
import Studio from './Studio.vue';
import Focus from './Focus.vue';
import Workbench from './Workbench.vue';
import { copy } from './copy';
const requested = Number(new URLSearchParams(location.search).get('v'));
const variant = ref(requested >= 1 && requested <= 3 ? requested - 1 : 0);
const surface = ref(new URLSearchParams(location.search).get('surface') === 'explainer' ? 'explainer' : 'quiz');
const revision = ref(0);
const direction = computed(() => copy.directions[variant.value]!);
const variants = [Studio, Focus, Workbench];
function remember() {
  const url = new URL(location.href);
  url.searchParams.set('v', String(variant.value + 1));
  url.searchParams.set('surface', surface.value);
  history.replaceState(null, '', url);
}
watch([variant, surface], remember);
document.title = copy.title;
</script>
<template>
  <div class="prototype" :class="direction.className">
    <header class="app-header">
      <a class="wordmark" href="#" @click.prevent="surface = 'quiz'">
        <span class="brand-icon" aria-hidden="true">{ }</span>{{ copy.product }}
      </a>
      <span class="project-name">{{ copy.project }}</span>
      <nav class="surface-switch" :aria-label="copy.surfaces">
        <BaseButton variant="bare" :aria-pressed="surface === 'quiz'" @click="surface = 'quiz'">{{ copy.quiz }}</BaseButton>
        <BaseButton variant="bare" :aria-pressed="surface === 'explainer'" @click="surface = 'explainer'">{{ copy.explainer }}</BaseButton>
      </nav>
      <span class="preview-label"><span />{{ copy.prototype }}</span>
    </header>
    <component :is="variants[variant]" :key="`${variant}-${revision}-${surface}`" :surface="surface" @quiz="surface = 'quiz'" />
    <footer class="prototype-footnote">{{ copy.note }}</footer>
    <PrototypePicker v-model="variant" @replay="revision++" />
  </div>
</template>
