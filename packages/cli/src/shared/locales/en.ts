import { applicationName } from '@code-comprehension/quiz-contract';
import { cliErrorCodes } from '../constants.js';
import { type CliErrorCode } from '../types.js';

export const messages = {
  explainer: {
    visual:
      'Match each visual beat to its scene type. Use valid source ranges, repair lines and unique selected item IDs; leave diagram fields empty for visual scenes.',
    demo: 'A scene with a demo requires a complete demo state on every beat. Omit beat demos when the scene has no demo.',
    flow: 'Each active edge must match an existing directed edge in this scene.',
    productPrepare: 'Capture current source evidence for selected product explainer scopes.',
    productValidate: 'Validate a prepared product explainer and its current evidence.',
    productStart: 'Launch a prepared product explainer without question-bank setup.',
    productDiscard: 'Remove an abandoned product explainer session.',
    productScope:
      'Choose distinct modules, or General system architecture on its own. Copy the prepared scope labels into a product presentation.',
    productContext:
      'Copy snapshot metadata from product explainer preparation. Regenerate if evidence changed.',
    productReference:
      'Cite a file in the prepared source inventory. Add missing supporting files to the plan and prepare again.',
    changeStart: 'Launch a prepared change explainer and check its source snapshot.',
    changeValidate: 'Validate a prepared change explainer against current code.',
    duration: 'Total scene duration must be at most 180 seconds, including transitions.',
    words: 'Companion prose must be at most 500 words across all paragraphs.',
    reference:
      'Use unique scene/node identifiers and connections/highlights that refer to existing nodes.',
    comparison:
      'For a prepared change, copy comparison and snapshot (including capturedAt) from preparation. Revision and uncommitted state must match. Product explainers must omit comparison.',
    validate: 'validate structured explainer data without launching',
    start: 'launch a silent explainer from validated JSON',
    valid: 'Explainer data is valid.',
  },
  developmentUi:
    'Serve a local Vite UI workspace with live updates (development only; Node.js 24.13.0+).',
  questionFormat: 'Question format for product checks/launch: mcq (default), written, or mixed.',
  writtenCount: 'Number of written questions in a mixed product sitting.',

  review: {
    address:
      'The saved local address is unavailable. Stop the process using that port and retry --resume-review with the same recovery file. No new session was started.',
    failure: 'Report a failed review using the current submission identity JSON.',
    resume:
      'Resume an interrupted review from its private recovery file at the same local address.',
    close: 'Delete an inactive review session and its private recovery data.',
    recovery:
      'Session recovery data is missing or corrupt. The existing quiz cannot be resumed. Keep any browser draft; explicitly start a new quiz when ready.',
    expired:
      'This review session has expired and its recovery data was removed. Start a new quiz explicitly.',
    active:
      'This review session already has a running runtime. Reconnect to that runtime instead of resuming another copy.',
    storage:
      'The private session could not be saved. Check local disk space and permissions before retrying.',

    session: (path: string) => `Review session: ${path}`,
    wait: 'Wait for written answers using a private review session file.',
    feedback: 'Send structured written feedback from a JSON file.',
    sessionOption: 'Private review session file for sending feedback.',
    invalid: 'Review data is invalid. Repair the reported fields and retry.',
    stale: 'This review no longer matches the active assessment or submission.',
    forbidden: 'This review session is not authorized.',
    unavailable: 'The review runtime is unavailable. Check that the session is still running.',
  },
  description: 'Open the local code comprehension application',
  help: 'display help for command',
  usage: (command: string) => `Usage: ${command} [options]`,
  optionsHeading: 'Options:',
  invalidArguments: 'Invalid command arguments. Run with --help to see available options.',
  missingOptionValue: 'Provide the required option value. Use --help to check the command syntax.',
  portOption: 'local port (0 chooses an available port)',
  quizOption: 'load an assessment from a quiz JSON file',
  noOpenOption: 'print the URL without opening a browser',
  invalidPort: (maximum: number) => `Port must be an integer between 0 and ${maximum}.`,
  started: (url: string) => `${applicationName} is running at ${url}`,
  stopHint: 'Press Ctrl+C to stop.',
  browserUnavailable: (url: string) => `Could not open a browser. Visit ${url} manually.`,
  notFound: 'Not found',
  quizValidation: {
    root: 'quiz',
    atPath: (path: string, detail: string) => `${path}: ${detail}`,
    duplicateId: 'Use unique identifiers within this list.',
    invalidSelectionGroup:
      'Each selection group must contain unique question IDs from this assessment.',
    unknownAnswer: 'Every correct answer must reference an option in this question.',
    answerCount:
      'Single-answer questions need exactly one correct option; multiple-answer questions need at least two.',
    expectedType: (type: string) => `Provide a value of type ${type}.`,
    tooBig: (maximum: string) =>
      `Provide at most ${maximum} characters or entries (or meet this numeric maximum).`,
    tooSmall: (minimum: string) =>
      `Provide at least ${minimum} characters or entries (or meet this numeric minimum).`,
    allowedValues: (values: string) => `Use one of these supported values: ${values}.`,
    unknownFields: (keys: string) => `Remove unrecognised fields: ${keys}.`,
    invalidFormat:
      'Check the value format; identifiers accept letters, numbers, underscores, and hyphens.',
  },
  assessment: {
    active: 'read the current assessment and displayed question mapping from a local runtime URL',
    revise: 'validate and replace an assessment using a revision receipt JSON file',
    runtime: 'local runtime URL for --revise-assessment',
    revised:
      'Replacement validated. Reload the browser to begin a new attempt with cleared selections and score.',
  },
  product: {
    architectureScope: 'General system architecture',
    limitedCoverage: (count: number) =>
      `This sitting is limited to ${count} questions; some selected areas may not appear. Retake to explore more of the question pool.`,
    questions: 'questions per product sitting (overrides the project default for this session)',
    retain: 'retain a bank after explicit agent review using a review JSON receipt',
    check: 'check whether a saved product bank matches current source content and assessment focus',
    refresh: 'request generation even if the product bank is valid (with --check-product)',
    validate: 'validate a generated product bank without saving or launching',
    save: 'validate and save a product bank in the configured project',
    start: 'launch one or more saved product banks by identifier',
    combinedTitle: (names: string[]) => names.join(' · '),
    conflicts: {
      config_ignored:
        'Project configuration is ignored by an existing rule. Adjust that rule to keep .comprehension/config.json trackable.',
      cache_ignored:
        'Product banks are ignored by an existing rule. Adjust that rule before committing banks.',
      cache_tracked:
        'Some product banks are already tracked. Ignore rules do not untrack files; review them before choosing whether to remove them from Git tracking.',
    },
    status: 'inspect product setup for the project',
    configure: 'save product bank tracking preference (git or local)',
  },
  change: {
    validate: 'validate generated questions and check the prepared code has not changed',
    start: 'launch a validated temporary change session',
    prepare: 'prepare a temporary change comparison for a quiz or explainer',
    target: 'intended change target branch or commit',
    baseline: 'explicit comparison commit when the baseline is ambiguous',
    repo: 'repository to assess (defaults to current directory)',
    discard: 'delete a prepared change session directory',
  },
  errors: {
    [cliErrorCodes.productExplainerSessionInvalid]:
      'Invalid or unavailable product explainer session. Prepare again with --prepare-product-explainer.',
    [cliErrorCodes.productExplainerStorageFailed]:
      'Unable to store the product explainer preparation. Narrow an oversized source inventory or check temporary-directory permissions and disk space.',
    [cliErrorCodes.productExplainerCleanupFailed]:
      'Unable to remove the temporary product explainer. Check permissions and retry --discard-product-explainer with its recorded directory.',
    [cliErrorCodes.productExplainerChanged]:
      'Source evidence changed since preparation. Prepare a new product explainer session and regenerate the explanation.',
    [cliErrorCodes.explainerInvalid]:
      'Explainer validation failed. Fix the reported fields before launching.',
    [cliErrorCodes.explainerUnreadable]:
      'Unable to read explainer JSON. Check its path, size, permissions and JSON syntax.',
    [cliErrorCodes.developmentUiUnavailable]:
      'Could not start the development UI. Use Node.js 24.13.0+ and provide the apps/web directory from a checkout with dependencies installed (pnpm install), then retry.',
    [cliErrorCodes.questionFormatInvalid]:
      'Use --format mcq, written, or mixed with --check-product or --product-bank. --written-questions requires a mixed product launch and must leave at least one MCQ.',
    [cliErrorCodes.questionFormatUnavailable]:
      'The bank cannot supply the requested question composition. Generate enough questions of each requested type or clarify the count before launching.',

    [cliErrorCodes.questionCountInvalid]:
      'Use a positive whole number of questions with --product-bank.',
    [cliErrorCodes.assessmentInvalid]:
      'Invalid assessment request. Use the current revision and displayToken with a valid input; displayed question IDs must match the current assessment.',
    [cliErrorCodes.assessmentStale]:
      'The assessment or displayed question order changed. Read --active-assessment again and review the current questions before revising.',
    [cliErrorCodes.assessmentUnavailable]:
      'Unable to reach the local assessment. Use its running http://127.0.0.1:PORT URL and retry.',
    [cliErrorCodes.assessmentSourceInvalid]:
      'Keep the same quiz workflow. Product revisions use saved bankIds in the current project; change and file revisions use quizPath. Start a new session for a different workflow.',

    [cliErrorCodes.productScopesInvalid]:
      'Select one or more module banks, or launch a General system architecture bank on its own.',
    [cliErrorCodes.productReviewInvalid]:
      'Provide a review receipt with bankId, the current reviewToken, confirmed: true, and a references array of valid questionId, referenceIndex, and line corrections within the source file. Include endLine when correcting an existing range, and keep both ends within the file. For architecture_focus reviews, also provide reviewedFocus: system_architecture_v1 after reviewing the whole bank for system architecture coverage. Do not confirm until every question, answer, explanation, and reference has been checked.',
    [cliErrorCodes.productReviewChanged]:
      'The bank or source inputs no longer match this review. Run --check-product and review the current inputs before confirming again.',
    [cliErrorCodes.productReviewRequired]:
      'The product bank needs agent review before reuse. Run --check-product, review the reported source or architecture-focus requirement against the whole bank, then explicitly retain or regenerate the bank.',
    [cliErrorCodes.productSourcesUnavailable]:
      'Cannot fingerprint the product sources. Check source patterns, supporting files, and references; use existing regular project files outside generated output.',
    [cliErrorCodes.productGenerationRequired]:
      'This product bank requires generation. Run --check-product to inspect the reason, then regenerate from current code and save before launching.',
    [cliErrorCodes.productSetupRequired]:
      'Run product setup first: ask whether banks should be committed, then use --configure-product git or local.',
    [cliErrorCodes.productBankInvalid]:
      'Use a product quiz without change comparison data or runtime revision metadata, repository-relative references, and a bank identifier containing only letters, numbers, underscores, or hyphens.',
    [cliErrorCodes.productStorageFailed]:
      'Unable to access project product data. Check .comprehension permissions and available disk space.',
    [cliErrorCodes.productConfigInvalid]:
      'Invalid product configuration. Use bankTracking git or local, configuration version 1, and an optional positive whole-number questionsPerSession. Repair .comprehension/config.json before continuing.',
    [cliErrorCodes.sessionWriteFailed]:
      'Unable to create or write the temporary change session. Check temporary-directory permissions and available disk space, then retry.',
    [cliErrorCodes.sessionCleanupFailed]:
      'Unable to remove the temporary change session. Check its directory permissions and retry --discard-change with the recorded session path.',
    [cliErrorCodes.changeChanged]:
      'The code or comparison changed since preparation. Prepare a new change session and regenerate learning content before launching.',
    [cliErrorCodes.changeQuizRequired]:
      'This change session requires quiz type change. Correct the generated quiz and validate again.',
    [cliErrorCodes.gitFailed]:
      'Unable to read the Git comparison. Check the repository and refs, fetch missing refs, and resolve conflicts before retrying.',
    [cliErrorCodes.baselineRequired]:
      'The checkout is on the target branch or target commit. Ask the engineer which earlier baseline to assess, then supply --baseline. Do not guess HEAD~1.',
    [cliErrorCodes.sessionInvalid]:
      'Invalid or unavailable change session. Prepare a new session with --prepare-change.',
    [cliErrorCodes.changeOptionsInvalid]:
      'Choose one quiz, explainer, change, or product action. Target and baseline only apply to --prepare-change, which requires --target. Use --repo only with change/product explainer preparation or project product actions. Use --refresh only with --check-product. Use --questions only with --product-bank. Use --runtime only with --revise-assessment, which requires it.',

    [cliErrorCodes.quizInvalid]:
      'Quiz validation failed. Fix the following fields before launching:',
    [cliErrorCodes.quizUnreadable]:
      'Unable to read the quiz file. Check the path and file permissions.',
    [cliErrorCodes.quizJsonInvalid]:
      'The quiz file is not valid JSON. Fix its syntax before launching.',
    [cliErrorCodes.uiMissing]:
      'Built UI is missing or unreadable. Rebuild or reinstall the application.',
    [cliErrorCodes.addressUnavailable]:
      'No local server address is available. Restart the application.',
    [cliErrorCodes.startupFailed]:
      'Unable to start the local application. Check the selected port and try again.',
    [cliErrorCodes.shutdownFailed]: 'Unable to stop the local application cleanly.',
  } satisfies Record<CliErrorCode, string>,
} as const;
