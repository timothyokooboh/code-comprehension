import { quizSchema, type QuizValidationIssue } from '@code-comprehension/quiz-contract';
import { readFile } from 'node:fs/promises';
import { captureQuizEvidence } from '../modules/code-evidence/capture.js';
import { cliErrorCodes } from './constants.js';
import { CliError } from './errors.js';

export class QuizValidationError extends CliError {
  constructor(readonly issues: QuizValidationIssue[]) {
    super(cliErrorCodes.quizInvalid);
  }
}

export async function readQuizData(path: string): Promise<unknown> {
  let content: string;

  try {
    content = await readFile(path, 'utf8');
  } catch (cause) {
    throw new CliError(cliErrorCodes.quizUnreadable, { cause });
  }

  try {
    return JSON.parse(content);
  } catch (cause) {
    throw new CliError(cliErrorCodes.quizJsonInvalid, { cause });
  }
}

export async function loadQuiz(path: string, repo?: string) {
  const result = quizSchema.safeParse(await readQuizData(path));

  if (!result.success) throw new QuizValidationError(result.error.issues);

  return repo
    ? captureQuizEvidence(result.data, repo)
    : { ...result.data, codeEvidence: undefined };
}
