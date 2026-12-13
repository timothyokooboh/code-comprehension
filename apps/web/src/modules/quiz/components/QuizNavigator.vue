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
    <p class="eyebrow font-mono text-(length:--text-xs) font-medium leading-[1.5] text-muted">
      {{ messages.workspace.navigation }}
    </p>

    <ol
      class="mt-4 space-y-1 [@media(max-width:1023px)]:mt-2 [@media(max-width:1023px)]:flex [@media(max-width:1023px)]:gap-1 [@media(max-width:1023px)]:overflow-x-auto"
    >
      <li v-for="(entry, index) in entries" :key="entry.anchor">
        <a
          :href="`#${entry.anchor}`"
          :aria-label="messages.workspace.jumpTo(index + 1, entry.prompt)"
          class="question-link flex items-start gap-3 rounded-control p-3 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-soft [@media(max-width:1023px)]:p-2"
        >
          <span
            class="question-index grid h-7 flex-[0_0_1.75rem] place-items-center rounded-control border text-(length:--text-xs) tabular-nums [@media(max-width:1023px)]:size-8"
            :class="
              entry.answered
                ? 'is-answered border-ink bg-accent text-ink shadow-index'
                : 'border-line'
            "
            aria-hidden="true"
            >{{ index + 1 }}</span
          >
          <span class="min-w-0 [@media(max-width:1023px)]:hidden">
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
