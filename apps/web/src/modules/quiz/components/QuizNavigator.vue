<script setup lang="ts">
import { messages } from '../../../shared/locales/en';

defineProps<{
  entries: {
    anchor: string;
    prompt: string;
    answered: boolean;
    correct?: boolean;
    writtenStatus?: string;
  }[];
}>();
</script>

<template>
  <nav :aria-label="messages.workspace.navigation" class="question-nav">
    <p class="eyebrow">{{ messages.workspace.navigation }}</p>

    <ol class="mt-4 space-y-1">
      <li v-for="(entry, index) in entries" :key="entry.anchor">
        <a
          :href="`#${entry.anchor}`"
          :aria-label="messages.workspace.jumpTo(index + 1, entry.prompt)"
          class="question-link"
        >
          <span
            class="question-index"
            :class="{ 'is-answered': entry.answered }"
            aria-hidden="true"
            >{{ index + 1 }}</span
          >
          <span class="min-w-0">
            <span class="block text-sm font-semibold leading-5">{{ entry.prompt }}</span>
            <span class="mt-1 block text-xs text-muted">{{
              entry.writtenStatus ??
              (entry.correct === undefined
                ? entry.answered
                  ? messages.workspace.answered
                  : messages.workspace.unanswered
                : entry.correct
                  ? messages.workspace.correct
                  : messages.workspace.review)
            }}</span>
          </span>
        </a>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.question-link {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: var(--radius-control);
}

.question-index {
  display: grid;
  place-items: center;
  flex: 0 0 1.75rem;
  height: 1.75rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

.is-answered {
  background: var(--color-accent);
  color: var(--color-ink);
  border-color: var(--color-ink);
  box-shadow: var(--shadow-index);
}

@media (hover: hover) and (pointer: fine) {
  .question-link:hover {
    background: var(--color-accent-soft);
  }
}

@media (max-width: 1023px) {
  ol {
    display: flex;
    gap: 0.25rem;
    overflow-x: auto;
    margin-top: 0.5rem;
  }

  .question-link {
    padding: 0.5rem;
  }

  .question-link > span:last-child {
    display: none;
  }

  .question-index {
    width: 2rem;
    height: 2rem;
  }
}
</style>
