export const productScopeKinds = { module: 'module', general: 'general' } as const;
export const architectureFocus = 'system_architecture_v1' as const;
export const cacheFormatVersion = 2;
export const bankTracking = { git: 'git', local: 'local' } as const;

export const productStatuses = {
  setupRequired: 'setup_required',
  ready: 'ready',
  valid: 'valid',
  saved: 'saved',
} as const;

export const gitTimeoutMs = 15_000;

export const productPaths = {
  directory: '.comprehension',
  config: '.comprehension/config.json',
  cache: '.comprehension/cache',
} as const;

export const cacheStatuses = {
  reviewRequired: 'review_required',
  reusable: 'reusable',
  generationRequired: 'generation_required',
} as const;

export const cacheReasons = {
  architecture: 'architecture_focus',
  format: 'question_format',
  missing: 'missing',
  incompatible: 'incompatible',
  changed: 'changed',
  refresh: 'refresh',
  unavailable: 'sources_unavailable',
} as const;

export const reviewStatuses = { retained: 'retained' } as const;

export const excludedDirectories = new Set([
  '.git',
  '.comprehension',
  'node_modules',
  'dist',
  'build',
  'coverage',
  '.next',
  '.nuxt',
]);

export const managedRule = `\n# code-comprehension managed cache\n/${productPaths.cache}/\n# end code-comprehension managed cache\n`;
export const escapedRule = managedRule.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const managedPattern = new RegExp(escapedRule.replace(/\n/g, '\\r?\\n'), 'g');

export const trackingConflicts = {
  configIgnored: 'config_ignored',
  cacheIgnored: 'cache_ignored',
  cacheTracked: 'cache_tracked',
} as const;

// Preserve Node's path.matchesGlob behaviour for repository source patterns.
export const sourceGlobOptions = {
  nocase: process.platform === 'darwin' || process.platform === 'win32',
  windowsPathsNoEscape: true,
  nonegate: true,
  nocomment: true,
  optimizationLevel: 2,
  platform: process.platform,
  nocaseMagicOnly: true,
} as const;
