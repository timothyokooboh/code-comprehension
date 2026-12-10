import { assessmentTypes, type Quiz } from '@code-comprehension/quiz-contract';
import { relativeSourcePath } from './schemas.js';

export function isProductQuiz(quiz: Quiz) {
  return (
    !quiz.codeEvidence &&
    quiz.type === assessmentTypes.product &&
    !quiz.comparison &&
    !quiz.runtimeRevision &&
    !quiz.attemptRevision &&
    !quiz.selectionFormat &&
    quiz.writtenCount === undefined &&
    quiz.questions.every((question) =>
      question.references.every(({ path }) => relativeSourcePath.safeParse(path).success),
    )
  );
}
