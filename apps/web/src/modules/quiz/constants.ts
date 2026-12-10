export const displayRequestTimeoutMs = 5_000;

export const quizRequestTimeoutMs = 5_000;

export const quizLoadErrorCodes = {
  unavailable: 'quiz_unavailable',
  invalidResponse: 'quiz_invalid_response',
} as const;

export const storageKey = 'code-comprehension:current-attempt:v1';

export const quizLoadStates = { loading: 'loading', loaded: 'loaded', failed: 'failed' } as const;
