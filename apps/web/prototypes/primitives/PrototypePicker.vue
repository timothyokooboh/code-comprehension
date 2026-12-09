<script setup lang="ts">
import { ref, nextTick, onMounted, onBeforeUnmount, watch } from 'vue';
import { copy } from './copy';
const model = defineModel<number>({ required: true });
const emit = defineEmits<{ replay: [] }>();
const nav = ref<HTMLElement | null>(null);
const ready = ref(false);
const highlight = ref({ width: '0px', transform: 'translateX(0px)' });
function measure() {
  const el = nav.value?.querySelectorAll<HTMLElement>('.proto-picker-item')[model.value];
  if (el) highlight.value = { width: `${el.offsetWidth}px`, transform: `translateX(${el.offsetLeft}px)` };
}
function keydown(event: KeyboardEvent) {
  const target = event.target as HTMLElement;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable || event.metaKey || event.ctrlKey || event.altKey) return;
  const number = Number(event.key);
  if (number >= 1 && number <= 3) model.value = number - 1;
  else if (event.key === 'ArrowRight') model.value = (model.value + 1) % 3;
  else if (event.key === 'ArrowLeft') model.value = (model.value + 2) % 3;
  else if (event.key.toLowerCase() === 'r') emit('replay');
  else return;
  event.preventDefault();
}
let firstFrame = 0;
let secondFrame = 0;
function connect() {
  measure();
  firstFrame = requestAnimationFrame(() => { secondFrame = requestAnimationFrame(() => { ready.value = true; }); });
  window.addEventListener('resize', measure);
  document.addEventListener('keydown', keydown);
}
function disconnect() {
  cancelAnimationFrame(firstFrame); cancelAnimationFrame(secondFrame);
  window.removeEventListener('resize', measure);
  document.removeEventListener('keydown', keydown);
}
watch(model, async () => { await nextTick(); measure(); });
onMounted(connect); onBeforeUnmount(disconnect);
</script>
<template>
  <nav ref="nav" class="proto-picker" :aria-label="copy.picker" :data-ready="ready || undefined">
    <span class="proto-picker-highlight" aria-hidden="true" :style="highlight" />
    <button v-for="(direction, index) in copy.directions" :key="direction.name" class="proto-picker-item"
      :data-active="model === index || undefined" :aria-current="model === index ? 'true' : undefined" @click="model = index">{{ direction.name }}</button>
  </nav>
</template>
<style src="./picker.css"></style>
