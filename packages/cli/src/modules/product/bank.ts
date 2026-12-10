import { isProductQuiz } from './validation.js';
import { captureQuizEvidence } from '../code-evidence/capture.js';
import { questionFormats, type ProductSelectionOptions } from '@code-comprehension/quiz-contract';
import { formatProductAssessment } from './format.js';
import { join } from 'node:path';
import { composeProductBanks } from './composition.js';
import { QuizValidationError, readQuizData } from '../../shared/load-quiz.js';
import { CliError, cliErrorCodes } from '../../shared/errors.js';
import { bankSchema, cacheFormatVersion } from './schemas.js';
import { configuredProject, inspectProductCache, cacheStatuses } from './cache.js';
import { captureSources } from './sources.js';
import { productStatuses } from './schemas.js';
import { ensureProductDirectory, productPaths, writeAtomic } from './project.js';
import { inspectTracking } from './ignore.js';

export async function loadProductBank(path: string) {
  const result = bankSchema.safeParse(await readQuizData(path));
  if (!result.success) throw new QuizValidationError(result.error.issues);
  const bank = result.data;
  if (!isProductQuiz(bank.quiz)) throw new CliError(cliErrorCodes.productBankInvalid);
  return bank;
}

export async function saveProductBank(repo: string, input: string) {
  const project = await configuredProject(repo);
  const bank = await loadProductBank(input);
  const sources = await captureSources(project.root, bank);
  if (!sources.length || sources.some(({ hash }) => hash === null))
    throw new CliError(cliErrorCodes.productSourcesUnavailable);
  const cached = { ...bank, version: cacheFormatVersion, sources };
  const relative = `${productPaths.cache}/${bank.id}.json`;
  try {
    await ensureProductDirectory(project.root, true);
    await writeAtomic(join(project.root, relative), `${JSON.stringify(cached, null, 2)}\n`);
  } catch (cause) {
    throw new CliError(cliErrorCodes.productStorageFailed, { cause });
  }
  return {
    status: productStatuses.saved,
    path: relative,
    conflicts: await inspectTracking(project.root, project.config, relative),
  };
}

export async function productAssessment(
  repo: string,
  ids: string[],
  selection: ProductSelectionOptions = {},
) {
  const project = await configuredProject(repo);
  const banks = [];
  for (const id of [...new Set(ids)].sort()) {
    const result = await inspectProductCache(
      repo,
      id,
      false,
      selection.format ?? questionFormats.mcq,
    );
    if (result.status === cacheStatuses.reviewRequired)
      throw new CliError(cliErrorCodes.productReviewRequired);
    if (result.status !== cacheStatuses.reusable)
      throw new CliError(cliErrorCodes.productGenerationRequired);
    banks.push(result.bank);
  }
  const captured = await captureQuizEvidence(
    formatProductAssessment(
      composeProductBanks(
        banks,
        selection.questionsPerSession ?? project.config.questionsPerSession,
      ),
      selection.format ?? questionFormats.mcq,
      selection.writtenCount,
    ),
    project.root,
  );
  for (const bank of banks) {
    const verified = await inspectProductCache(
      repo,
      bank.id,
      false,
      selection.format ?? questionFormats.mcq,
    );
    if (verified.status !== cacheStatuses.reusable)
      throw new CliError(cliErrorCodes.productReviewRequired);
  }
  return captured;
}
