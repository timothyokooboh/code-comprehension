<script setup lang="ts">
import { computed } from 'vue';
import { connectionStates } from '../constants.ts';
import { useRuntimeConnection } from '../composables/useRuntimeConnection';
import { messages } from '../../../shared/locales/en';

const { state } = useRuntimeConnection();

const message = computed(() =>
  state.value.status === connectionStates.failed
    ? messages.connection.errors[state.value.errorCode]
    : messages.connection[state.value.status],
);

const role = computed(() => (state.value.status === connectionStates.failed ? 'alert' : 'status'));
</script>

<template>
  <p class="font-mono text-xs text-muted" :role="role">{{ message }}</p>
</template>
