import {
  applicationName,
  questionTypes,
  reviewErrors,
  reviewStates,
} from '@code-comprehension/quiz-contract';
import { quizLoadErrorCodes } from '../../modules/quiz/api/quiz-errors.ts';
import { type QuizLoadErrorCode } from '../../modules/quiz/types.ts';
import { runtimeErrorCodes } from '../../modules/runtime/api/runtime-errors.ts';
import { type RuntimeErrorCode } from '../../modules/runtime/types.ts';
import { diagramErrorCodes } from '../diagrams/render-diagram.ts';
import { type DiagramErrorCode } from '../types.ts';

export const messages = {
  speech: {
    start: 'Dictate your answer',
    stop: 'Stop and add transcript',
    cancel: 'Cancel recording',
    recording: 'Voice input',
    privacy:
      'Dictation uses your browser’s speech service and may send audio for online processing. No API key needed.',
    states: {
      idle: '',
      requesting: 'Allow microphone access to begin…',
      listening: 'Listening — stop to add your words',
      stopping: 'Finishing your transcript…',
    },
    errors: {
      unsupported: 'Dictation is unavailable in this browser. You can still type your answer.',
      permission:
        'Microphone or speech access was denied. Allow it in your browser settings, then try again.',
      microphone:
        'Could not access a microphone. Check your microphone connection and browser settings.',
      network:
        'The speech service could not connect. Check your connection and try again. Any completed words were added.',
      empty: 'No speech was recognised. Try again or type your answer.',
      interrupted:
        'Recording ended before you stopped it. Any completed words were added; check the text before continuing.',
      failed:
        'Dictation could not finish. Any completed words were added. Try again or type your answer.',
      limit:
        'Your answer reached the character limit. Only the transcript that fits was added; edit your answer before continuing.',
    },
    finishFirst: 'Stop or cancel dictation before submitting your answers.',
  },
  written: {
    retryLocked:
      'Answers are locked while submission is unresolved. This page retries the same answers automatically when the runtime reconnects.',
    answer: 'Your explanation',
    placeholder: 'Explain what happens and why…',
    states: {
      [reviewStates.waiting]: {
        title: 'Waiting for a reviewer',
        detail: 'Your accepted answers are saved. A reviewer is connected and waiting for work.',
      },
      [reviewStates.reviewing]: {
        title: 'Reviewing your answer…',
        detail:
          'Your agent is checking your reasoning against the supporting code. Feedback will appear here automatically.',
      },
      [reviewStates.disconnected]: {
        title: 'Reviewer disconnected',
        detail:
          'Your accepted answers are saved. No active reviewer is currently observed. Say “Reconnect to my quiz” in agent chat; you do not need to submit again.',
      },
      [reviewStates.failed]: {
        title: 'Review needs attention',
        detail:
          'Your accepted answers are saved, but the review could not be completed. Say “Reconnect to my quiz” in agent chat to retry the review.',
      },
      [reviewStates.completed]: {
        title: 'Review completed',
        detail: 'Your feedback is saved for this session.',
      },
    },
    pending: 'Submission not yet confirmed',
    pendingDetail:
      'Your answers are saved in this browser tab. The runtime has not confirmed acceptance. This page will retry the same submission automatically when it reconnects.',

    understood: 'What you got right',
    missing: 'What to add or correct',
    resultHint:
      'Written feedback appears below each question. MCQ results do not include written answers.',
    mcqScore: (correct: number, total: number, percentage: number) =>
      `MCQ score: ${correct} of ${total} (${percentage}%)`,
    verdicts: {
      correct: 'Correct',
      partial: 'Partly correct',
      incorrect: 'Needs correction',
      uncertain: 'Couldn’t assess',
    },
    errors: {
      [reviewErrors.address]:
        'The saved local address is unavailable. Ask your agent to resume this session at its original address.',
      [reviewErrors.recovery]:
        'Session recovery data is missing or corrupt. Keep your browser draft and ask your agent for recovery help.',
      [reviewErrors.expired]:
        'This review session has expired. Ask your agent to start a new quiz.',
      [reviewErrors.active]:
        'This review session is already active. Reconnect to the existing runtime.',
      [reviewErrors.storage]:
        'Your answers could not be saved locally. Keep this page open and check browser storage, disk space, and permissions with your agent.',
      [reviewErrors.invalid]: 'The review data is invalid. Ask your agent to check the session.',
      [reviewErrors.stale]: 'This assessment has changed. Reload to start the current assessment.',
      [reviewErrors.forbidden]:
        'This review session is not authorized. Reopen the quiz from your agent.',
      [reviewErrors.unavailable]:
        'The local review server is unavailable. Keep this page open and say “Reconnect to my quiz” in agent chat to resume the same session.',
    },
  },
  app: {
    title: applicationName,
    tagline: 'Local learning workspace',
    quizHeading: 'Know how it works.',
    quizIntroduction: 'Think through the behaviour. Then follow the evidence.',
    introduction: 'A space to understand your changes and the systems you build.',
  },
  connection: {
    connecting: 'Connecting locally…',
    connected: 'Connected locally',
    errors: {
      [runtimeErrorCodes.unavailable]: 'Unable to connect. Restart the CLI and reload this page.',
      [runtimeErrorCodes.invalidResponse]:
        'The local server returned an invalid response. Restart the CLI and reload this page.',
      [runtimeErrorCodes.notReady]:
        'The local server is not ready. Restart the CLI and reload this page.',
    } satisfies Record<RuntimeErrorCode, string>,
  },
  quiz: {
    loading: 'Loading assessment…',
    displayUnavailable:
      'Question numbering could not be shared with your agent. Reload this page before asking about a numbered question.',
    scope: (scopes: readonly string[]) => `Scope: ${scopes.join(', ')}`,
    question: (number: number, prompt: string) => `${number}. ${prompt}`,
    instructions: {
      [questionTypes.single]: 'Choose one answer.',
      [questionTypes.multiple]: 'Choose all correct answers.',
    },
    correctAnswers: (answers: readonly string[]) => `Correct answers: ${answers.join('; ')}`,
    correctSelected: 'Correct — your selection',
    correctMissed: 'Correct — not selected',
    incorrectSelected: 'Incorrect — your selection',
    submit: 'Submit answers',
    submitHint: 'Select an answer for every question before submitting.',
    retake: 'Retake quiz',
    resultLabel: 'Assessment result',
    score: (correct: number, total: number, percentage: number) =>
      `Score: ${correct} of ${total} (${percentage}%)`,
    perfect: 'Every answer is correct.',
    reviewHint: 'Review the correct answers, then try again.',
    errors: {
      [quizLoadErrorCodes.unavailable]:
        'Unable to load the assessment. Restart the CLI and reload this page.',
      [quizLoadErrorCodes.invalidResponse]:
        'The assessment data is invalid. Ask your agent to validate it and restart the quiz.',
    } satisfies Record<QuizLoadErrorCode, string>,
  },
  changeComparison: {
    label: 'Change comparison',
    target: 'Target',
    baseline: 'Baseline commit',
    uncommitted: 'Uncommitted changes',
    included: 'Included (staged, unstaged, and untracked files)',
    none: 'None at preparation',
  },
  workspace: {
    navigation: 'Question index',
    jumpTo: (number: number, prompt: string) => `Go to question ${number}: ${prompt}`,
    assessmentMode: 'Assessment',
    reviewMode: 'Results',
    progress: 'Your progress',
    answeredCount: (answered: number, total: number) => `${answered} / ${total}`,
    questionCount: (total: number) => (total === 1 ? '1 question' : `${total} questions`),
    prompt: 'Questions',
    evidence: 'Answers / Evidence',
    answered: 'Answered',
    unanswered: 'Not answered',
    correct: 'Correct',
    review: 'Needs review',
  },
  diagram: {
    expand: 'Expand diagram',
    close: 'Close diagram',
    title: 'Supporting diagram',
    loading: 'Rendering diagram…',
    source: 'Diagram source',
    errors: {
      [diagramErrorCodes.renderFailed]:
        'Unable to render this diagram. You can inspect its source below.',
    } satisfies Record<DiagramErrorCode, string>,
  },
  explanation: {
    label: (number: number) => `Explanation for question ${number}`,
    heading: 'Why this answer is correct',
    showConcise: 'Show concise explanation',
    showDetailed: 'Show detailed explanation',
    references: 'Supporting code',
    referenceHint: 'Select a reference to inspect the supporting code.',
    location: (path: string, line?: number) => (line === undefined ? path : `${path}:${line}`),
  },
  assessment: {
    label: 'Quiz session',
    emptyTitle: 'No assessment loaded',
    emptyDescription:
      'Ask your agent to launch a change quiz or product quiz. Your assessment will open in this workspace.',
    recovery: {
      eyebrow: 'Back to understanding',
      title: 'Let’s reconnect your quiz.',
      invalidTitle: 'This quiz needs a quick fix.',
      description: 'We couldn’t load this assessment from your local quiz server.',
      restartTitle: 'Restart your quiz',
      restartDescription:
        'Return to your agent or terminal and restart the quiz. If it opens a new address, use that tab instead.',
      reloadTitle: 'Come back here',
      reloadDescription:
        'If the server is running at this same address, reload this page to try again.',
      invalidDescription:
        'Ask your agent to validate the assessment data and restart the quiz, then open the address it provides.',
      reload: 'Reload page',
      footer: 'Your next insight is just a connection away.',
    },
  },
} as const;
