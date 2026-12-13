import { assessmentTypes } from '@code-comprehension/quiz-contract';
import { basename } from 'node:path';
import { cliErrorCodes } from '../../shared/constants.js';
import { CliError } from '../../shared/errors.js';
import { loadQuiz } from '../../shared/load-quiz.js';
import { readCurrentChangeEvidence } from './evidence.js';

export async function loadChangeAssessment(directory: string, replacementPath?: string) {
  const session = await readCurrentChangeEvidence(directory);
  const { manifest } = session;
  const quiz = await loadQuiz(replacementPath ?? session.quizPath, manifest.repo);

  if (quiz.type !== assessmentTypes.change) throw new CliError(cliErrorCodes.changeQuizRequired);
  await readCurrentChangeEvidence(directory);

  return { ...quiz, id: basename(session.directory), comparison: manifest.comparison };
}
