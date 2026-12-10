import {
  assessmentSourceKinds,
  changeSessionStatuses,
  questionFormats,
  type QuestionFormat,
} from '@code-comprehension/quiz-contract';
import { resolve } from 'node:path';
import { readActiveAssessment, reviseAssessment } from './modules/assessment/client.js';
import { loadChangeAssessment } from './modules/change/assessment.js';
import { loadChangeExplainer } from './modules/change/explainer.js';
import { discardChange, prepareChange } from './modules/change/session.js';
import { captureExplainerEvidence } from './modules/code-evidence/capture.js';
import { loadExplainer } from './modules/explainer/load.js';
import { loadProductExplainer } from './modules/explainer/product/load.js';
import {
  discardProductExplainer,
  prepareProductExplainer,
} from './modules/explainer/product/session.js';
import { loadProductBank, productAssessment, saveProductBank } from './modules/product/bank.js';
import { cacheStatuses, inspectProductCache } from './modules/product/cache.js';
import { configureProduct, reconcileProductSetup } from './modules/product/config.js';
import { productStatuses } from './modules/product/constants.js';
import { projectRoot } from './modules/product/project.js';
import { retainProductBank } from './modules/product/review.js';
import { requestReview } from './modules/written-review/client.js';
import { closeRecovery } from './modules/written-review/recovery.js';
import { CliError, cliErrorCodes } from './shared/errors.js';
import { launch, launchAssessment, launchExplainer } from './shared/launch.js';
import { messages } from './shared/locales/en.js';

type CommandOptions = {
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

function validateOptions(options: CommandOptions) {
  if (
    (options.format && !options.checkProduct && !options.productBank) ||
    (options.writtenQuestions !== undefined &&
      (!options.productBank || options.format !== questionFormats.mixed))
  )
    throw new CliError(cliErrorCodes.questionFormatInvalid);
  if (options.questions !== undefined && !options.productBank)
    throw new CliError(cliErrorCodes.questionCountInvalid);
  const modes = [
    options.prepareProductExplainer,
    options.validateProductExplainer,
    options.productExplainer,
    options.discardProductExplainer,
    options.changeExplainer,
    options.validateChangeExplainer,
    options.explainer,
    options.validateExplainer,
    options.resumeReview,
    options.closeReview,
    options.waitReview,
    options.reviewFeedback,
    options.reviewFailure,
    options.activeAssessment,
    options.reviseAssessment,
    options.prepareChange,
    options.discardChange,
    options.validateChange,
    options.changeSession,
    options.quiz,
    options.retainProduct,
    options.checkProduct,
    options.productStatus,
    options.configureProduct,
    options.validateProduct,
    options.saveProduct,
    options.productBank,
  ].filter((value) => value !== undefined && value !== false);
  const hasComparisonOptions = options.target !== undefined || options.baseline !== undefined;
  if (
    options.devUi &&
    modes.length &&
    !options.explainer &&
    !options.productExplainer &&
    !options.changeExplainer &&
    !options.quiz &&
    !options.productBank &&
    !options.changeSession &&
    !options.resumeReview
  ) {
    throw new CliError(cliErrorCodes.changeOptionsInvalid);
  }
  const acceptsRepo =
    options.prepareProductExplainer ||
    options.retainProduct ||
    options.checkProduct ||
    options.prepareChange ||
    options.productStatus ||
    options.configureProduct ||
    options.saveProduct ||
    options.productBank;
  if (Boolean(options.reviewFeedback || options.reviewFailure) !== Boolean(options.reviewSession))
    throw new CliError(cliErrorCodes.changeOptionsInvalid);
  if (
    Boolean(options.runtime) !== Boolean(options.reviseAssessment) ||
    (options.refresh && !options.checkProduct) ||
    modes.length > 1 ||
    (hasComparisonOptions && !options.prepareChange) ||
    (options.prepareChange && !options.target) ||
    (options.repo !== undefined && !acceptsRepo)
  ) {
    throw new CliError(cliErrorCodes.changeOptionsInvalid);
  }
}

export async function runCommand(options: CommandOptions) {
  validateOptions(options);
  if (options.prepareProductExplainer) {
    console.log(
      JSON.stringify(
        await prepareProductExplainer(
          options.repo ?? process.cwd(),
          options.prepareProductExplainer,
        ),
      ),
    );
  } else if (options.validateProductExplainer) {
    await loadProductExplainer(options.validateProductExplainer);
    console.log(messages.explainer.valid);
  } else if (options.discardProductExplainer) {
    await discardProductExplainer(options.discardProductExplainer);
  } else if (options.productExplainer) {
    const directory = resolve(options.productExplainer);
    await launchExplainer(options, await loadProductExplainer(directory), () =>
      discardProductExplainer(directory),
    );
  } else if (options.validateChangeExplainer) {
    await loadChangeExplainer(options.validateChangeExplainer);
    console.log(messages.explainer.valid);
  } else if (options.changeExplainer) {
    const directory = resolve(options.changeExplainer);
    await launchExplainer(options, await loadChangeExplainer(directory), () =>
      discardChange(directory),
    );
  } else if (options.validateExplainer) {
    await loadExplainer(options.validateExplainer);
    console.log(messages.explainer.valid);
  } else if (options.explainer) {
    await launchExplainer(
      options,
      await captureExplainerEvidence(await loadExplainer(options.explainer), process.cwd()),
    );
  } else if (options.resumeReview) {
    await launchAssessment(options, null);
  } else if (options.closeReview) {
    closeRecovery(options.closeReview);
  } else if (options.waitReview || options.reviewFeedback || options.reviewFailure) {
    console.log(
      JSON.stringify(
        await requestReview(
          options.waitReview ?? options.reviewSession!,
          options.reviewFeedback ?? options.reviewFailure,
          Boolean(options.reviewFailure),
        ),
      ),
    );
  } else if (options.activeAssessment) {
    console.log(JSON.stringify(await readActiveAssessment(options.activeAssessment)));
  } else if (options.reviseAssessment && options.runtime) {
    console.log(await reviseAssessment(options.runtime, options.reviseAssessment));
  } else if (options.retainProduct) {
    console.log(
      JSON.stringify(await retainProductBank(options.repo ?? process.cwd(), options.retainProduct)),
    );
  } else if (options.checkProduct) {
    const result = await inspectProductCache(
      options.repo ?? process.cwd(),
      options.checkProduct,
      options.refresh,
      options.format ?? questionFormats.mcq,
    );
    if (result.status === cacheStatuses.reviewRequired) {
      const { bank, current: _current, ...report } = result;
      console.log(JSON.stringify({ ...report, scope: bank.scope }));
    } else {
      console.log(
        JSON.stringify(
          result.status === cacheStatuses.reusable
            ? { status: result.status, scope: result.bank.scope, conflicts: result.conflicts }
            : result,
        ),
      );
    }
  } else if (options.validateProduct) {
    await loadProductBank(options.validateProduct);
    console.log(JSON.stringify({ status: productStatuses.valid }));
  } else if (options.saveProduct) {
    console.log(
      JSON.stringify(await saveProductBank(options.repo ?? process.cwd(), options.saveProduct)),
    );
  } else if (options.productBank) {
    const repo = await projectRoot(options.repo ?? process.cwd());
    const quiz = await productAssessment(repo, options.productBank, {
      questionsPerSession: options.questions,
      format: options.format,
      writtenCount: options.writtenQuestions,
    });
    await launchAssessment(options, quiz, undefined, {
      kind: assessmentSourceKinds.product,
      repo,
      bankIds: options.productBank,
      questionsPerSession: quiz.selectionSize,
      format: quiz.selectionFormat,
      writtenCount: quiz.writtenCount,
    });
  } else if (options.productStatus) {
    console.log(JSON.stringify(await reconcileProductSetup(options.repo ?? process.cwd())));
  } else if (options.configureProduct) {
    console.log(
      JSON.stringify(
        await configureProduct(options.repo ?? process.cwd(), options.configureProduct),
      ),
    );
  } else if (options.prepareChange && options.target) {
    console.log(
      JSON.stringify(
        await prepareChange(options.repo ?? process.cwd(), options.target, options.baseline),
      ),
    );
  } else if (options.discardChange) {
    await discardChange(options.discardChange);
  } else if (options.validateChange) {
    await loadChangeAssessment(options.validateChange);
    console.log(JSON.stringify({ status: changeSessionStatuses.valid }));
  } else if (options.changeSession) {
    const directory = resolve(options.changeSession);
    const quiz = await loadChangeAssessment(directory);
    await launchAssessment(options, quiz, undefined, {
      kind: assessmentSourceKinds.change,
      directory,
    });
  } else await launch(options);
}
