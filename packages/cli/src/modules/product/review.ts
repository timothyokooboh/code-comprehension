import type { Quiz } from '@code-comprehension/quiz-contract';
import { realpath } from 'node:fs/promises';
import { readSource } from '../code-evidence/source.js';
import { join } from 'node:path';
import type { z } from 'zod';
import { cliErrorCodes } from '../../shared/constants.js';
import { CliError } from '../../shared/errors.js';
import { readQuizData } from '../../shared/load-quiz.js';
import { configuredProject, inspectProductCache } from './cache.js';
import {
  architectureFocus,
  cacheReasons,
  cacheStatuses,
  productPaths,
  reviewStatuses,
} from './constants.js';
import { writeAtomic } from './project.js';
import { reviewSchema } from './schemas.js';

function correctReferences(quiz: Quiz, updates: z.infer<typeof reviewSchema>['references']) {
  const questions = structuredClone(quiz.questions);
  const seen = new Set<string>();

  for (const update of updates) {
    const key = `${update.questionId}:${update.referenceIndex}`;
    const reference = questions.find(({ id }) => id === update.questionId)?.references[
      update.referenceIndex
    ];

    if (!reference || seen.has(key)) throw new CliError(cliErrorCodes.productReviewInvalid);
    seen.add(key);

    if (reference.endLine !== undefined && update.endLine === undefined)
      throw new CliError(cliErrorCodes.productReviewInvalid);

    if (update.endLine !== undefined && update.endLine < update.line)
      throw new CliError(cliErrorCodes.productReviewInvalid);
    reference.line = update.line;
    reference.endLine = update.endLine;
  }

  return { ...quiz, questions };
}

async function validateReferenceLines(root: string, quiz: Quiz) {
  const lineCounts = new Map<string, number>();

  for (const question of quiz.questions) {
    for (const reference of question.references) {
      if (reference.line === undefined) continue;
      let count = lineCounts.get(reference.path);

      if (count === undefined) {
        try {
          count = (await readSource(await realpath(root), reference.path)).split('\n').length;
        } catch (cause) {
          throw new CliError(cliErrorCodes.productSourcesUnavailable, { cause });
        }
        lineCounts.set(reference.path, count);
      }

      if (reference.line > count || (reference.endLine ?? reference.line) > count)
        throw new CliError(cliErrorCodes.productReviewInvalid);
    }
  }
}

export async function retainProductBank(repo: string, input: string) {
  const receipt = reviewSchema.safeParse(await readQuizData(input));

  if (!receipt.success) throw new CliError(cliErrorCodes.productReviewInvalid);
  const review = receipt.data;
  const result = await inspectProductCache(repo, review.bankId);

  if (result.status !== cacheStatuses.reviewRequired || result.reviewToken !== review.reviewToken) {
    throw new CliError(cliErrorCodes.productReviewChanged);
  }

  if (result.reason === cacheReasons.architecture && review.reviewedFocus !== architectureFocus) {
    throw new CliError(cliErrorCodes.productReviewInvalid);
  }

  if (!result.current.length || result.current.some(({ hash }) => hash === null))
    throw new CliError(cliErrorCodes.productSourcesUnavailable);
  const project = await configuredProject(repo);
  const quiz = correctReferences(result.bank.quiz, review.references);
  await validateReferenceLines(project.root, quiz);
  const verified = await inspectProductCache(repo, review.bankId);

  if (
    verified.status !== cacheStatuses.reviewRequired ||
    verified.reviewToken !== review.reviewToken
  ) {
    throw new CliError(cliErrorCodes.productReviewChanged);
  }
  const scope =
    result.reason === cacheReasons.architecture
      ? { ...result.bank.scope, focus: architectureFocus }
      : result.bank.scope;
  const retained = { ...result.bank, scope, quiz, sources: verified.current };
  await writeAtomic(
    join(project.root, productPaths.cache, `${review.bankId}.json`),
    `${JSON.stringify(retained, null, 2)}\n`,
  );

  return { status: reviewStatuses.retained, conflicts: project.conflicts };
}
