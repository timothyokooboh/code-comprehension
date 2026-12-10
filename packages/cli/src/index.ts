#!/usr/bin/env node
import { Command } from 'commander';
import { runCommand } from './commands.js';
import {
  automaticPort,
  parsePort,
  parseQuestionCount,
  parseQuestionFormat,
} from './shared/options.js';
import { formatHelp, reportFailure } from './shared/command-output.js';
import { messages } from './shared/locales/en.js';

await new Command()
  .name('code-comprehension')
  .description(messages.description)
  .configureHelp({ formatHelp })
  .configureOutput({ writeErr: () => {} })
  .exitOverride()
  .helpOption('-h, --help', messages.help)
  .option('--resume-review <session>', messages.review.resume)
  .option('--close-review <session>', messages.review.close)
  .option('--wait-review <session>', messages.review.wait)
  .option('--review-failure <path>', messages.review.failure)
  .option('--review-feedback <path>', messages.review.feedback)
  .option('--review-session <session>', messages.review.sessionOption)
  .option('--active-assessment <url>', messages.assessment.active)
  .option('--revise-assessment <path>', messages.assessment.revise)
  .option('--runtime <url>', messages.assessment.runtime)
  .option('--retain-product <path>', messages.product.retain)
  .option('--check-product <id>', messages.product.check)
  .option('--refresh', messages.product.refresh)
  .option('--validate-product <path>', messages.product.validate)
  .option('--save-product <path>', messages.product.save)
  .option('--format <format>', messages.questionFormat, parseQuestionFormat)
  .option('--written-questions <count>', messages.writtenCount, parseQuestionCount)
  .option('--questions <count>', messages.product.questions, parseQuestionCount)
  .option('--product-bank <ids...>', messages.product.start)
  .option('--product-status', messages.product.status)
  .option('--configure-product <tracking>', messages.product.configure)
  .option('--prepare-change', messages.change.prepare)
  .option('--target <ref>', messages.change.target)
  .option('--baseline <ref>', messages.change.baseline)
  .option('--repo <path>', messages.change.repo)
  .option('--validate-change <directory>', messages.change.validate)
  .option('--change-session <directory>', messages.change.start)
  .option('--discard-change <directory>', messages.change.discard)
  .option('--port <number>', messages.portOption, parsePort, automaticPort)
  .option('--prepare-product-explainer <path>', messages.explainer.productPrepare)
  .option('--validate-product-explainer <directory>', messages.explainer.productValidate)
  .option('--product-explainer <directory>', messages.explainer.productStart)
  .option('--discard-product-explainer <directory>', messages.explainer.productDiscard)
  .option('--change-explainer <directory>', messages.explainer.changeStart)
  .option('--validate-change-explainer <directory>', messages.explainer.changeValidate)
  .option('--explainer <path>', messages.explainer.start)
  .option('--validate-explainer <path>', messages.explainer.validate)
  .option('--quiz <path>', messages.quizOption)
  .option('--no-open', messages.noOpenOption)
  .option('--dev-ui <directory>', messages.developmentUi)
  .action(runCommand)
  .parseAsync()
  .catch(reportFailure);
