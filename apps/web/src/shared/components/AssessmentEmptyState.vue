<script setup lang="ts">
import { BaseButton } from '@code-comprehension/ui-lib';
import { computed } from 'vue';
import { quizLoadErrorCodes } from '../../modules/quiz/constants.ts';
import { type QuizLoadErrorCode } from '../../modules/quiz/types.ts';
import { messages } from '../locales/en';

const props = defineProps<{ errorCode?: QuizLoadErrorCode }>();
const copy = messages.assessment.recovery;
const invalid = computed(() => props.errorCode === quizLoadErrorCodes.invalidResponse);

const title = computed(() =>
  !props.errorCode
    ? messages.assessment.emptyTitle
    : invalid.value
      ? copy.invalidTitle
      : copy.title,
);

function reloadPage() {
  window.location.reload();
}
</script>

<template>
  <section
    class="empty-state mx-auto my-[clamp(2rem,7vh,5rem)] max-w-[620px] px-6 pb-8 text-center"
    aria-labelledby="assessment-empty-title"
  >
    <div
      class="workspace-sketch mx-auto mb-6 w-[220px] [@media(max-width:480px)]:mb-4 [@media(max-width:480px)]:w-[170px]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 240 180" fill="none">
        <circle cx="120" cy="90" r="78" fill="var(--color-accent-soft)" />
        <g transform="rotate(-7 115 86)">
          <rect x="54" y="28" width="132" height="120" rx="7" fill="var(--color-ink)" />
          <rect
            x="49"
            y="23"
            width="132"
            height="120"
            rx="7"
            fill="var(--color-canvas)"
            stroke="var(--color-ink)"
            stroke-width="2"
          />
          <path d="M50 49h130" stroke="var(--color-ink)" stroke-width="2" />
          <circle cx="62" cy="36" r="2" fill="var(--color-ink)" />
          <circle cx="71" cy="36" r="2" fill="var(--color-ink)" />
          <rect
            x="65"
            y="66"
            width="14"
            height="14"
            rx="2"
            fill="var(--color-accent)"
            stroke="var(--color-ink)"
          />
          <path
            d="m68 72 3 3 5-6M91 72h65M91 98h49M91 121h59"
            stroke="var(--color-ink)"
            stroke-width="2"
            stroke-linecap="round"
          />
          <rect
            x="65"
            y="92"
            width="14"
            height="14"
            rx="2"
            stroke="var(--color-line)"
            stroke-width="2"
          />
          <rect
            x="65"
            y="115"
            width="14"
            height="14"
            rx="2"
            stroke="var(--color-line)"
            stroke-width="2"
          />
        </g>
        <circle
          cx="182"
          cy="133"
          r="25"
          fill="var(--color-accent)"
          stroke="var(--color-ink)"
          stroke-width="2"
        />
        <path
          d="m170 137 8-8m8 8 8-8m-15-7 7 7m-10 10 7 7M165 119l-4-4m38 34 4 4"
          stroke="var(--color-ink)"
          stroke-width="2.5"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <p class="eyebrow font-mono text-(length:--text-xs) font-medium leading-[1.5] text-muted">
      {{ copy.eyebrow }}
    </p>
    <h2
      id="assessment-empty-title"
      class="empty-title my-3 text-empty-title leading-[1.15] font-semibold tracking-[-0.045em] text-balance"
    >
      {{ title }}
    </h2>
    <p
      class="empty-description mx-auto max-w-[440px] text-body-small leading-[1.7] text-pretty text-muted"
      :role="errorCode ? 'alert' : undefined"
    >
      {{
        !errorCode
          ? messages.assessment.emptyDescription
          : invalid
            ? copy.invalidDescription
            : copy.description
      }}
    </p>

    <ol
      v-if="errorCode && !invalid"
      class="recovery-steps my-8 grid list-none gap-5 border-y border-line py-6 text-left [@media(max-width:480px)]:my-6"
    >
      <li class="recovery-step flex gap-4 text-control leading-[1.65] text-muted">
        <span
          class="step-number grid size-[26px] shrink-0 place-items-center rounded-full border border-line font-mono text-(length:--text-xs) text-ink"
          aria-hidden="true"
          >1</span
        >
        <div>
          <h3 class="step-title mb-1 font-semibold text-ink">{{ copy.restartTitle }}</h3>
          <p>{{ copy.restartDescription }}</p>
        </div>
      </li>
      <li class="recovery-step flex gap-4 text-control leading-[1.65] text-muted">
        <span
          class="step-number grid size-[26px] shrink-0 place-items-center rounded-full border border-line font-mono text-(length:--text-xs) text-ink"
          aria-hidden="true"
          >2</span
        >
        <div>
          <h3 class="step-title mb-1 font-semibold text-ink">{{ copy.reloadTitle }}</h3>
          <p>{{ copy.reloadDescription }}</p>
        </div>
      </li>
    </ol>
    <BaseButton
      v-if="errorCode"
      type="button"
      variant="primary"
      press
      class="reload-button min-h-11 gap-[0.65rem]"
      @click="reloadPage"
    >
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M20 7v5h-5M20 12a8 8 0 1 0-2 5M20 7v5l-4-4" />
      </svg>
      {{ copy.reload }}
    </BaseButton>
    <p class="empty-footer mt-8 font-mono text-caption text-muted">{{ copy.footer }}</p>
  </section>
</template>
