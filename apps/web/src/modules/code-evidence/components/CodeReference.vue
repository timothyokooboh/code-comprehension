<script setup lang="ts">
import { BaseButton, BaseDialog } from '@code-comprehension/ui-lib';
import { computed, ref } from 'vue';
import {
  evidenceKey,
  evidenceStates,
  evidenceLimits,
  type SourceReference,
} from '@code-comprehension/quiz-contract';
import { useCodeEvidence } from '../context';
import { useHighlightedCode } from '../highlight';
import { codeEvidenceMessages as copy } from '../../../shared/locales/code-evidence.en.ts';

const props = defineProps<{ reference: SourceReference }>();
const evidence = useCodeEvidence();

const snapshot = computed(() =>
  evidence.value.find((item) => item.key === evidenceKey(props.reference)),
);

const available = computed(
  () => snapshot.value?.status === evidenceStates.available && Boolean(snapshot.value.lines),
);

const location = computed(() =>
  copy.location(props.reference.path, props.reference.line, props.reference.endLine),
);

const expanded = ref(false);

const highlighted = useHighlightedCode(
  () => props.reference.path,
  () => snapshot.value?.lines ?? [],
  expanded,
);

const lines = computed(() =>
  highlighted.value.map((html, index) => {
    const number = (snapshot.value?.startLine ?? 1) + index;

    return {
      number,
      html,
      focused:
        props.reference.line !== undefined &&
        number >= props.reference.line &&
        number <=
          Math.min(
            props.reference.endLine ?? props.reference.line,
            props.reference.line + evidenceLimits.focusLines - 1,
          ),
    };
  }),
);
</script>

<template>
  <BaseDialog
    v-model:open="expanded"
    :title="location"
    :close-label="copy.close"
    :inset="false"
    :animated="false"
  >
    <template #eyebrow
      ><p
        class="eyebrow font-mono font-medium leading-[1.5] text-caption tracking-[0.12em] text-code-label uppercase"
      >
        {{ copy.title }}
      </p></template
    >

    <template #title
      ><code>{{ location }}</code></template
    >

    <template #trigger="{ attributes }">
      <BaseButton
        v-bind="attributes"
        type="button"
        variant="panel"
        class="reference-trigger w-full justify-start text-left"
        :aria-label="copy.open(location)"
      >
        <span class="reference-icon font-mono opacity-55" aria-hidden="true">&lt;/&gt;</span>
        <span
          ><code class="text-code wrap-anywhere">{{ location }}</code
          ><span
            v-if="reference.description"
            class="description mt-1 block text-code text-code-description"
            >{{ reference.description }}</span
          ></span
        >
        <span aria-hidden="true" class="expand-icon ml-auto">↗</span>
      </BaseButton>
    </template>

    <p v-if="reference.description" class="code-description mx-6 my-[1.2rem]">
      {{ reference.description }}
    </p>

    <template v-if="available">
      <p v-if="!reference.line" class="notice px-6 py-4 text-control">{{ copy.opening }}</p>

      <div
        class="snapshot-meta flex flex-wrap justify-between gap-2 px-6 py-4 font-mono text-caption leading-[normal] text-code-meta [@media(max-width:600px)]:px-4"
      >
        <span>{{ copy.captured }}</span><span v-if="snapshot?.commit">{{
          copy.commit(snapshot.commit)
        }}</span>
      </div>

      <div
        class="code-scroll max-h-[60dvh] overflow-auto border-y border-line bg-code-surface py-4 focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-[3px]"
        tabindex="0"
        :aria-label="copy.title"
      >
        <pre
          class="m-0 min-w-max font-mono text-code leading-[1.8] [tab-size:2] [@media(max-width:600px)]:text-(length:--text-xs)"
        ><code><span v-for="line in lines" :key="line.number" class="code-line block min-h-[1.8em] pr-6" :class="{ 'focused bg-code-highlight shadow-code-highlight': line.focused }"><span class="line-number inline-block w-[4.5em] pr-[1.5em] text-right text-code-line-number select-none" aria-hidden="true">{{ line.number }}</span><span v-html="line.html" /></span></code></pre>
      </div>

      <p v-if="snapshot?.truncated" class="notice px-6 py-4 text-control">{{ copy.truncated }}</p>
    </template>

    <p v-else class="notice px-6 py-4 text-control">{{ copy.unavailable }}</p>

    <footer v-if="available" class="px-6 py-4 text-code text-code-label">
      <a
        class="font-semibold text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-[3px]"
        v-if="snapshot?.githubUrl"
        :href="snapshot.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        >{{ copy.github }} <span aria-hidden="true">↗</span></a
      ><span v-else>{{ copy.local }}</span>
    </footer>
  </BaseDialog>
</template>

<style scoped>
:deep(.hljs-keyword),
:deep(.hljs-selector-tag) {
  color: var(--color-syntax-keyword);
}

:deep(.hljs-string),
:deep(.hljs-attr) {
  color: var(--color-syntax-string);
}

:deep(.hljs-number),
:deep(.hljs-literal) {
  color: var(--color-syntax-number);
}

:deep(.hljs-comment) {
  color: var(--color-syntax-comment);
  font-style: italic;
}

:deep(.hljs-title),
:deep(.hljs-built_in) {
  color: var(--color-syntax-title);
}
</style>
