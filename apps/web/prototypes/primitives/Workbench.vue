<script setup lang="ts">
import LearningSurface from './LearningSurface.vue';
defineProps<{ surface: string }>();
defineEmits<{ quiz: [] }>();
</script>
<template><LearningSurface :surface="surface" direction="workbench" @quiz="$emit('quiz')" /></template>
<style src="./workbench.css"></style>
