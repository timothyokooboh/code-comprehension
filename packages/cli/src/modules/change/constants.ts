export const sessionVersion = 1;

export const sessionPrefix = 'code-comprehension-change-';
export const manifestName = 'session.json';
export const diffName = 'changes.diff';
export const quizName = 'quiz.json';
export const explainerName = 'explainer.json';

export const gitTimeoutMs = 15_000;
export const maximumDiffBytes = 16 * 1024 * 1024;

export const remotePrefix = 'refs/remotes/';

export const diffOptions = ['diff', '--no-ext-diff', '--no-textconv', '--no-renames'];
