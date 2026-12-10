import type { QuestionFormat } from '@code-comprehension/quiz-contract';
import type { cliErrorCodes } from './constants.js';
import type { startServer } from './server.js';

export type CommandOptions = {
  prepareProductExplainer?: string;
  validateProductExplainer?: string;
  productExplainer?: string;
  discardProductExplainer?: string;
  changeExplainer?: string;
  validateChangeExplainer?: string;
  explainer?: string;
  validateExplainer?: string;
  resumeReview?: string;
  closeReview?: string;
  waitReview?: string;
  reviewFeedback?: string;
  reviewFailure?: string;
  reviewSession?: string;
  format?: QuestionFormat;
  writtenQuestions?: number;
  port: number;
  open: boolean;
  quiz?: string;
  questions?: number;
  devUi?: string;
  activeAssessment?: string;
  reviseAssessment?: string;
  runtime?: string;
  retainProduct?: string;
  checkProduct?: string;
  refresh?: boolean;
  productStatus?: boolean;
  configureProduct?: string;
  validateProduct?: string;
  saveProduct?: string;
  productBank?: string[];
  prepareChange?: boolean;
  target?: string;
  baseline?: string;
  repo?: string;
  discardChange?: string;
  validateChange?: string;
  changeSession?: string;
};

export type LocalApplication = Awaited<ReturnType<typeof startServer>>;

export type CliErrorCode = (typeof cliErrorCodes)[keyof typeof cliErrorCodes];
