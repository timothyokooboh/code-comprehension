import type { CodeEvidence } from '@code-comprehension/quiz-contract';
import type { ComputedRef, InjectionKey } from 'vue';

export const evidenceContext: InjectionKey<ComputedRef<readonly CodeEvidence[]>> =
  Symbol('code-evidence');

export const languages: Record<string, string> = {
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
