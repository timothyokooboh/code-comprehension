import { computed, ref, watch, type Ref } from 'vue';
const languages: Record<string, string> = {
  ts: 'typescript',
  tsx: 'typescript',
  js: 'javascript',
  jsx: 'javascript',
  mjs: 'javascript',
  vue: 'xml',
  html: 'xml',
  css: 'css',
  json: 'json',
  py: 'python',
  rb: 'ruby',
  go: 'go',
  rs: 'rust',
  java: 'java',
  sh: 'bash',
  yml: 'yaml',
  yaml: 'yaml',
  md: 'markdown',
  sql: 'sql',
};
const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
export function useHighlightedCode(
  path: () => string,
  lines: () => readonly string[],
  expanded: Readonly<Ref<boolean>>,
) {
  const highlighted = ref<string[] | null>(null);
  watch(
    [path, lines, expanded],
    async (_, __, onCleanup) => {
      let active = true;
      onCleanup(() => {
        active = false;
      });
      highlighted.value = null;
      if (!expanded.value) return;
      try {
        const { default: highlighter } =
          await import('highlight.js/lib/common');
        const language = languages[path().split('.').pop() ?? ''];
        if (!active || !language || !highlighter.getLanguage(language)) return;
        // Highlight lines independently so every HTML fragment has balanced tags.
        highlighted.value = lines().map(
          (line) =>
            highlighter.highlight(line, { language, ignoreIllegals: true })
              .value,
        );
      } catch {
        /* Escaped plain text remains readable if highlighting cannot load. */
      }
    },
    { immediate: true },
  );
  return computed(() => highlighted.value ?? lines().map(escape));
}
