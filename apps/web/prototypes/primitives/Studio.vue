<script setup lang="ts">
import LearningSurface from './LearningSurface.vue';
defineProps<{ surface: string }>();
defineEmits<{ quiz: [] }>();
</script>
<template><LearningSurface :surface="surface" direction="studio" @quiz="$emit('quiz')" /></template>
<style src="./studio.css"></style>
