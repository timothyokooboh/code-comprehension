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
