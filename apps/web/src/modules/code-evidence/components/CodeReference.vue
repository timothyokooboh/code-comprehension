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
      ><p class="eyebrow">{{ copy.title }}</p></template
    >

    <template #title
      ><code>{{ location }}</code></template
    >

    <template #trigger="{ attributes }">
      <BaseButton
        v-bind="attributes"
        type="button"
        variant="panel"
        class="reference-trigger"
        :aria-label="copy.open(location)"
      >
        <span class="reference-icon" aria-hidden="true">&lt;/&gt;</span>
        <span
          ><code>{{ location }}</code
          ><span v-if="reference.description" class="description">{{
            reference.description
          }}</span></span
        >
        <span aria-hidden="true" class="expand-icon">↗</span>
      </BaseButton>
    </template>

    <p v-if="reference.description" class="code-description">
      {{ reference.description }}
    </p>

    <template v-if="available">
      <p v-if="!reference.line" class="notice">{{ copy.opening }}</p>

      <div class="snapshot-meta">
        <span>{{ copy.captured }}</span><span v-if="snapshot?.commit">{{
          copy.commit(snapshot.commit)
        }}</span>
      </div>

      <div class="code-scroll" tabindex="0" :aria-label="copy.title">
        <pre><code><span v-for="line in lines" :key="line.number" class="code-line" :class="{ focused: line.focused }"><span class="line-number" aria-hidden="true">{{ line.number }}</span><span v-html="line.html" /></span></code></pre>
      </div>

      <p v-if="snapshot?.truncated" class="notice">{{ copy.truncated }}</p>
    </template>

    <p v-else class="notice">{{ copy.unavailable }}</p>

    <footer v-if="available">
      <a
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
.reference-trigger {
  width: 100%;
  text-align: left;
  justify-content: flex-start;
}

.reference-trigger code {
  font-size: var(--text-code);
  overflow-wrap: anywhere;
}

.reference-icon {
  font-family: var(--font-mono);
  opacity: 0.55;
}

.expand-icon {
  margin-left: auto;
}

.description {
  display: block;
  font-size: var(--text-code);
  margin-top: 0.25rem;
  color: var(--color-code-description);
}

.eyebrow {
  font-size: var(--text-caption);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-code-label);
}

.code-description {
  margin: 1.2rem 1.5rem;
}

.snapshot-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  color: var(--color-code-meta);
  font: var(--text-caption) var(--font-mono);
}

.code-scroll {
  overflow: auto;
  background: var(--color-code-surface);
  max-height: 60dvh;
  padding: 1rem 0;
  border-block: 1px solid var(--color-line);
}

pre {
  font: var(--text-code)/1.8 var(--font-mono);
  margin: 0;
  tab-size: 2;
  min-width: max-content;
}

.code-line {
  display: block;
  padding-right: 1.5rem;
  min-height: 1.8em;
}

.code-line.focused {
  background: var(--color-code-highlight);
  box-shadow: var(--shadow-code-highlight);
}

.line-number {
  display: inline-block;
  user-select: none;
  width: 4.5em;
  text-align: right;
  padding-right: 1.5em;
  color: var(--color-code-line-number);
}

.notice {
  padding: 1rem 1.5rem;
  font-size: var(--text-control);
}

footer {
  padding: 1rem 1.5rem;
  font-size: var(--text-code);
  color: var(--color-code-label);
}

footer a {
  font-weight: 600;
  color: var(--color-ink);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.code-scroll:focus-visible,
footer a:focus-visible {
  outline: 2px solid var(--color-ink);
  outline-offset: 3px;
}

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

@media (max-width: 600px) {
  .snapshot-meta {
    padding: 1rem;
  }

  pre {
    font-size: var(--text-xs);
  }
}
</style>
