import {
  assessmentSourceKinds,
  type AssessmentSource,
  type RevisionInput,
} from '@code-comprehension/quiz-contract';
import { cliErrorCodes } from '../../shared/constants.js';
import { CliError } from '../../shared/errors.js';
import { loadQuiz } from '../../shared/load-quiz.js';
import { loadChangeAssessment } from '../change/assessment.js';
import { productAssessment } from '../product/bank.js';

export async function loadRevision(source: AssessmentSource, input: RevisionInput) {
  if (source.kind === assessmentSourceKinds.product && 'bankIds' in input)
    return productAssessment(source.repo, input.bankIds, {
      questionsPerSession: input.questionsPerSession ?? source.questionsPerSession,
      format: input.format ?? source.format,
      writtenCount: input.writtenCount ?? source.writtenCount,
    });

  if (source.kind === assessmentSourceKinds.change && 'quizPath' in input)
    return loadChangeAssessment(source.directory, input.quizPath);

  if (source.kind === assessmentSourceKinds.file && 'quizPath' in input)
    return loadQuiz(input.quizPath, source.repo);

  throw new CliError(cliErrorCodes.assessmentSourceInvalid);
}
