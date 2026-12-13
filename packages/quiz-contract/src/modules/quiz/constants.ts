export const quizSchemaVersion = 1;
export const writtenQuizSchemaVersion = 2;
export const quizPath = '/api/quiz';

export const questionTypes = {
  single: 'single',
  multiple: 'multiple',
  written: 'written',
} as const;

export const questionFormats = { mcq: 'mcq', written: 'written', mixed: 'mixed' } as const;
export const assessmentTypes = { change: 'change', product: 'product' } as const;

export const quizIssueCodes = {
  duplicateId: 'duplicate_id',
  unknownAnswer: 'unknown_answer',
  invalidSelectionGroup: 'invalid_selection_group',
  answerCount: 'answer_count',
} as const;

export const minimumOptions = 2;
export const minimumMultipleAnswers = 2;

export const percentageScale = 100;

export const defaultProductQuestionCount = 10;
