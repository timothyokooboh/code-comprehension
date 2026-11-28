<script setup lang="ts">
import { computed, useId, useTemplateRef } from 'vue';
import {
  evidenceKey,
  evidenceStates,
  evidenceLimits,
  type SourceReference,
} from '@code-comprehension/quiz-contract';
import { useCodeEvidence } from '../code-evidence/context';
import { useHighlightedCode } from '../code-evidence/highlight';
import { useDialogExpansion } from '../composables/useDialogExpansion';
import { codeEvidenceMessages as copy } from '../locales/code-evidence.en';
const props = defineProps<{ reference: SourceReference }>();
const evidence = useCodeEvidence();
const snapshot = computed(() =>
  evidence.value.find((item) => item.key === evidenceKey(props.reference)),
);
const available = computed(
  () =>
    snapshot.value?.status === evidenceStates.available &&
    Boolean(snapshot.value.lines),
);
const location = computed(() =>
  copy.location(
    props.reference.path,
    props.reference.line,
    props.reference.endLine,
  ),
);
const id = useId();
const dialog = useTemplateRef<HTMLDialogElement>('dialog');
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const { expanded, expand, close } = useDialogExpansion(dialog, trigger);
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
  <button
    ref="trigger"
    type="button"
    class="reference-trigger"
    :aria-label="copy.open(location)"
    aria-haspopup="dialog"
    :aria-controls="id"
    :aria-expanded="expanded"
    @click="expand"
  >
    <span class="reference-icon" aria-hidden="true">&lt;/&gt;</span>
    <span
      ><code>{{ location }}</code
      ><span v-if="reference.description" class="description">{{
        reference.description
      }}</span></span
    >
    <span aria-hidden="true" class="expand-icon">↗</span>
  </button>
  <Teleport to="body">
    <dialog
      :id="id"
      ref="dialog"
      class="code-dialog"
      :style="{ viewTransitionName: `code-reference-${id}` }"
      :aria-labelledby="`${id}-title`"
      @cancel.prevent="close()"
    >
      <header class="code-header">
        <div>
          <p class="eyebrow">{{ copy.title }}</p>
          <h2 :id="`${id}-title`">{{ location }}</h2>
        </div>
        <button
          type="button"
          autofocus
          class="close-button"
          :aria-label="copy.close"
          @click="close"
        >
          ×
        </button>
      </header>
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
    </dialog>
  </Teleport>
</template>
<style scoped>
.reference-trigger {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  text-align: left;
  padding: 0.7rem 0.8rem;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  background: var(--canvas);
  cursor: pointer;
  transition: background-color 160ms ease;
  color: var(--ink);
}
.reference-trigger code {
  font-size: 0.8rem;
  overflow-wrap: anywhere;
}
.reference-icon {
  font-family: monospace;
  opacity: 0.55;
}
.expand-icon {
  margin-left: auto;
}
.description {
  display: block;
  font-size: 0.8rem;
  margin-top: 0.25rem;
  color: #647062;
}
.code-dialog {
  margin: auto;
  width: min(960px, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--canvas);
  color: var(--ink);
  box-shadow: 0 24px 80px #0003;
  overflow: auto;
}
.code-dialog::backdrop {
  background: #17201980;
}
.code-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.4rem 1.5rem;
  border-bottom: 1px solid var(--line);
}
h2 {
  font:
    500 0.95rem ui-monospace,
    monospace;
  overflow-wrap: anywhere;
  margin-top: 0.5rem;
}
.eyebrow {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #63705e;
}
.close-button {
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
  border: 1px solid var(--line);
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.4rem;
  line-height: 1;
  background: var(--surface);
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
  color: #687260;
  font:
    0.7rem ui-monospace,
    monospace;
}
.code-scroll {
  overflow: auto;
  background: #f5f6f0;
  max-height: 60dvh;
  padding: 1rem 0;
  border-block: 1px solid var(--line);
}
pre {
  font:
    13px/1.8 ui-monospace,
    SFMono-Regular,
    Consolas,
    monospace;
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
  background: #e9efce;
  box-shadow: inset 3px 0 #819336;
}
.line-number {
  display: inline-block;
  user-select: none;
  width: 4.5em;
  text-align: right;
  padding-right: 1.5em;
  color: #8c9480;
}
.notice {
  padding: 1rem 1.5rem;
  font-size: 0.85rem;
}
footer {
  padding: 1rem 1.5rem;
  font-size: 0.8rem;
  color: #63705e;
}
footer a {
  font-weight: 600;
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 4px;
}
:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 3px;
}
:deep(.hljs-keyword),
:deep(.hljs-selector-tag) {
  color: #77548a;
}
:deep(.hljs-string),
:deep(.hljs-attr) {
  color: #42734e;
}
:deep(.hljs-number),
:deep(.hljs-literal) {
  color: #9b6233;
}
:deep(.hljs-comment) {
  color: #75806a;
  font-style: italic;
}
:deep(.hljs-title),
:deep(.hljs-built_in) {
  color: #386c91;
}
@media (hover: hover) and (pointer: fine) {
  .reference-trigger:hover,
  .close-button:hover {
    background: var(--surface);
  }
}
@media (prefers-reduced-motion: reduce) {
  .reference-trigger {
    transition: none;
  }
}
@media (max-width: 600px) {
  .code-header {
    padding: 1rem;
  }
  .snapshot-meta {
    padding: 1rem;
  }
  pre {
    font-size: 12px;
  }
}
</style>
