<script setup lang="ts">
import { BaseButton, BaseTextarea, BaseField } from '@code-comprehension/ui-lib';
import { nextTick, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue';
import { reviewLimits } from '@code-comprehension/quiz-contract';
import { useDictation } from '../../speech/composables/useDictation';
import { appendTranscript } from '../../speech/recognition';
import { speechErrors, speechStates } from '../../speech/constants.ts';
import { messages } from '../../../shared/locales/en';

const props = defineProps<{ id: string; answer: string; readonly: boolean }>();
const emit = defineEmits<{ answer: [value: string[]]; recording: [active: boolean] }>();
const textarea = useTemplateRef('textarea');
const stopButton = useTemplateRef('stopButton');
const cancelButton = useTemplateRef('cancelButton');
const limited = ref(false);
const speech = useDictation(append);
const { state, active, levels, error, supported } = speech;

function append(transcript: string) {
  if (props.readonly) return;
  const combined = appendTranscript(props.answer, transcript);
  limited.value = combined.length > reviewLimits.answerCharacters;
  emit('answer', [combined.slice(0, reviewLimits.answerCharacters)]);
}

function update(value: string) {
  emit('answer', [value]);
}

function start() {
  limited.value = false;
  void speech.start();
}

watch(
  active,
  async (value) => {
    emit('recording', value);
    await nextTick();

    if (!value && textarea.value) {
      textarea.value.focusEnd();
    } else cancelButton.value?.focus();
  },
  { flush: 'sync' },
);

watch(state, async (value) => {
  if (value === speechStates.listening) {
    await nextTick();
    stopButton.value?.focus();
  }
});

watch(
  () => props.readonly,
  (value) => {
    if (value) speech.cancel();
  },
);

onBeforeUnmount(() => {
  speech.cancel();
  emit('recording', false);
});
</script>

<template>
  <BaseField
    :label="messages.written.answer"
    :error="
      error || limited ? messages.speech.errors[limited ? speechErrors.limit : error!] : undefined
    "
    :help="
      !readonly
        ? supported
          ? messages.speech.privacy
          : messages.speech.errors.unsupported
        : undefined
    "
  >
    <div class="answer-editor">
      <div v-if="active" class="recording-surface" @keydown.esc.prevent="speech.cancel">
        <div class="recording-pill" role="group" :aria-label="messages.speech.recording">
          <BaseButton
            ref="cancelButton"
            type="button"
            icon
            round
            press
            variant="inverse"
            :aria-label="messages.speech.cancel"
            :title="messages.speech.cancel"
            @click="speech.cancel"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </BaseButton>
          <div class="waveform" aria-hidden="true">
            <span
              v-for="(level, index) in levels"
              :key="index"
              class="wave-bar"
              :style="{ transform: `scaleY(${Math.max(0.08, level)})` }"
            />
          </div>
          <BaseButton
            ref="stopButton"
            type="button"
            icon
            round
            press
            variant="light"
            :disabled="state !== speechStates.listening"
            :aria-label="messages.speech.stop"
            :title="messages.speech.stop"
            @click="speech.stop"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <rect x="4" y="4" width="12" height="12" rx="2" />
            </svg>
          </BaseButton>
        </div>

        <p role="status" class="recording-status">{{ messages.speech.states[state] }}</p>
      </div>

      <template v-else>
        <BaseTextarea
          :id="id"
          ref="textarea"
          :model-value="answer"
          accessory
          :readonly="readonly"
          :maxlength="reviewLimits.answerCharacters"
          rows="3"
          :placeholder="messages.written.placeholder"
          @update:model-value="update"
        />
        <BaseButton
          type="button"
          icon
          round
          press
          variant="surface"
          class="microphone-button"
          :disabled="readonly || !supported"
          :aria-label="messages.speech.start"
          :title="supported ? messages.speech.start : messages.speech.errors.unsupported"
          @click="start"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="2" width="6" height="12" rx="3" />
            <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8" />
          </svg>
        </BaseButton>
      </template>
    </div>
  </BaseField>
</template>

<style scoped>
.answer-editor {
  position: relative;
}

.microphone-button {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
}

.recording-surface {
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0;
  gap: 0.75rem;
}

.recording-pill {
  display: flex;
  align-items: center;
  gap: 1rem;
  border-radius: var(--radius-pill);
  padding: 0.5rem;
  background: var(--color-recording-surface);
  color: var(--color-inverse);
}

.waveform {
  display: flex;
  flex: 1;
  min-width: 0;
  height: 2.5rem;
  align-items: center;
  justify-content: space-between;
  gap: 3px;
  overflow: hidden;
}

.wave-bar {
  flex: 1;
  max-width: 3px;
  min-width: 1px;
  height: 100%;
  border-radius: var(--radius-pill);
  background: var(--color-recording-wave);
}

.recording-status {
  text-align: center;
  font-size: var(--text-xs);
  color: var(--color-muted);
}

@media (prefers-reduced-motion: reduce) {
  .wave-bar {
    transform: scaleY(0.15) !important;
  }
}
</style>
