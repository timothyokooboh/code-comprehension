export const automaticPort = 0;
export const maximumPort = 65_535;

export const contentTypes: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

export const commanderErrorCodes = {
  invalidArgument: 'commander.invalidArgument',
  missingOptionArgument: 'commander.optionMissingArgument',
} as const;

export const cliErrorCodes = {
  productExplainerSessionInvalid: 'product_explainer_session_invalid',
  productExplainerStorageFailed: 'product_explainer_storage_failed',
  productExplainerCleanupFailed: 'product_explainer_cleanup_failed',
  productExplainerChanged: 'product_explainer_changed',
  explainerInvalid: 'explainer_invalid',
  explainerUnreadable: 'explainer_unreadable',
  developmentUiUnavailable: 'development_ui_unavailable',
  questionFormatInvalid: 'question_format_invalid',
  questionFormatUnavailable: 'question_format_unavailable',
  questionCountInvalid: 'question_count_invalid',
  assessmentInvalid: 'assessment_invalid',
  assessmentStale: 'assessment_stale',
  assessmentUnavailable: 'assessment_unavailable',
  assessmentSourceInvalid: 'assessment_source_invalid',

  productScopesInvalid: 'product_scopes_invalid',
  productReviewInvalid: 'product_review_invalid',
  productReviewChanged: 'product_review_changed',
  productReviewRequired: 'product_review_required',
  productSourcesUnavailable: 'product_sources_unavailable',
  productGenerationRequired: 'product_generation_required',
  productSetupRequired: 'product_setup_required',
  productBankInvalid: 'product_bank_invalid',
  productStorageFailed: 'product_storage_failed',
  productConfigInvalid: 'product_config_invalid',
  sessionWriteFailed: 'session_write_failed',
  sessionCleanupFailed: 'session_cleanup_failed',
  changeChanged: 'change_changed',
  changeQuizRequired: 'change_quiz_required',
  gitFailed: 'git_failed',
  baselineRequired: 'baseline_required',
  sessionInvalid: 'session_invalid',
  changeOptionsInvalid: 'change_options_invalid',
  quizInvalid: 'quiz_invalid',
  quizUnreadable: 'quiz_unreadable',
  quizJsonInvalid: 'quiz_json_invalid',
  uiMissing: 'ui_missing',
  addressUnavailable: 'address_unavailable',
  startupFailed: 'startup_failed',
  shutdownFailed: 'shutdown_failed',
} as const;

export const browserLaunchers = {
  mac: '/usr/bin/open',
  windows: 'rundll32.exe',
  windowsHandler: 'url.dll,FileProtocolHandler',
  linux: 'xdg-open',
  wsl: 'explorer.exe',
} as const;
