import { changeSessionStatuses } from '@code-comprehension/quiz-contract';
import { existsSync, lstatSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { CliError, cliErrorCodes } from '../../shared/errors.js';
import { captureComparison } from './comparison.js';
import { sessionVersion } from './constants.js';
import { manifestSchema } from './schemas.js';

const sessionPrefix = 'code-comprehension-change-';
const manifestName = 'session.json';
const diffName = 'changes.diff';
const quizName = 'quiz.json';
const explainerName = 'explainer.json';

export async function prepareChange(repo: string, target: string, baseline?: string) {
  const snapshot = await captureComparison(repo, target, baseline);
  if (!snapshot.diff)
    return { status: changeSessionStatuses.noChanges, comparison: snapshot.comparison };
  const capturedAt = new Date().toISOString();
  const sourceSnapshot = {
    revision: snapshot.comparison.head,
    capturedAt,
    includesUncommitted: snapshot.comparison.includesUncommitted,
  };
  let directory: string | undefined;
  try {
    directory = await mkdtemp(join(await realpath(tmpdir()), sessionPrefix));
    await writeFile(
      join(directory, manifestName),
      JSON.stringify({
        capturedAt,
        version: sessionVersion,
        repo: snapshot.root,
        baselineOverride: baseline,
        comparison: snapshot.comparison,
        fingerprint: snapshot.fingerprint,
      }),
      { mode: 0o600 },
    );
    await writeFile(join(directory, diffName), snapshot.diff, { mode: 0o600 });
    return {
      status: changeSessionStatuses.prepared,
      directory,
      diffPath: join(directory, diffName),
      quizPath: join(directory, quizName),
      explainerPath: join(directory, explainerName),
      snapshot: sourceSnapshot,
      comparison: snapshot.comparison,
    };
  } catch (cause) {
    if (directory) {
      try {
        await rm(directory, { recursive: true, force: true });
      } catch (cleanupCause) {
        throw new CliError(cliErrorCodes.sessionWriteFailed, {
          cause: new AggregateError([cause, cleanupCause]),
        });
      }
    }
    throw new CliError(cliErrorCodes.sessionWriteFailed, { cause });
  }
}

function readSessionSync(path: string) {
  try {
    const directory = resolve(path);
    if (
      !lstatSync(directory).isDirectory() ||
      dirname(directory) !== realpathSync(tmpdir()) ||
      !basename(directory).startsWith(sessionPrefix)
    )
      throw new Error();
    const manifest = manifestSchema.parse(
      JSON.parse(readFileSync(join(directory, manifestName), 'utf8')),
    );
    return {
      directory,
      manifest,
      quizPath: join(directory, quizName),
      explainerPath: join(directory, explainerName),
    };
  } catch (cause) {
    throw new CliError(cliErrorCodes.sessionInvalid, { cause });
  }
}

export async function discardChange(path: string) {
  const { directory } = await readSession(path);
  try {
    await rm(directory, { recursive: true, force: true });
  } catch (cause) {
    throw new CliError(cliErrorCodes.sessionCleanupFailed, { cause });
  }
}

export async function readSession(path: string) {
  return readSessionSync(path);
}

export function discardChangeSync(path: string) {
  if (!existsSync(path)) return;
  const { directory } = readSessionSync(path);
  try {
    rmSync(directory, { recursive: true, force: true });
  } catch (cause) {
    throw new CliError(cliErrorCodes.sessionCleanupFailed, { cause });
  }
}
