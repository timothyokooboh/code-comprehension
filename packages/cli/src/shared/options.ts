import { questionCountSchema, questionFormatSchema } from '@code-comprehension/quiz-contract';
import { InvalidArgumentError } from 'commander';
import { automaticPort, cliErrorCodes, maximumPort } from './constants.js';
import { CliError } from './errors.js';
import { messages } from './locales/en.js';

export function parsePort(value: string) {
  const port = Number(value);

  if (
    !/^\d+$/.test(value) ||
    !Number.isInteger(port) ||
    port < automaticPort ||
    port > maximumPort
  ) {
    throw new InvalidArgumentError(messages.invalidPort(maximumPort));
  }

  return port;
}

export function parseQuestionCount(value: string) {
  const parsed = questionCountSchema.safeParse(Number(value));

  if (!/^\d+$/.test(value) || !parsed.success)
    throw new CliError(cliErrorCodes.questionCountInvalid);

  return parsed.data;
}

export function parseQuestionFormat(value: string) {
  const parsed = questionFormatSchema.safeParse(value);

  if (!parsed.success) throw new CliError(cliErrorCodes.questionFormatInvalid);

  return parsed.data;
}
