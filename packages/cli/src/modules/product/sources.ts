import { isEvidencePath } from '../code-evidence/policy.js';
import picomatch from 'picomatch';
import { createHash } from 'node:crypto';
import { lstat, readFile, realpath } from 'node:fs/promises';
import { join } from 'node:path';
import { cliErrorCodes } from '../../shared/constants.js';
import { CliError } from '../../shared/errors.js';
import { excludedDirectories, sourceGlobOptions } from './constants.js';
import { projectGit } from './project.js';
import type { ProductSourceScope } from './types.js';

const isExcluded = (path: string) =>
  !isEvidencePath(path) || path.split('/').some((part) => excludedDirectories.has(part));
const normalise = (path: string) => path.replace(/^\.\//, '').replace(/\/$/, '');

async function fingerprint(root: string, path: string) {
  try {
    const target = join(root, path);
    if ((await realpath(target)) !== target)
      throw new CliError(cliErrorCodes.productSourcesUnavailable);

    if (!(await lstat(join(root, path))).isFile())
      throw new CliError(cliErrorCodes.productSourcesUnavailable);

    return createHash('sha256')
      .update(await readFile(join(root, path)))
      .digest('hex');
  } catch (cause) {
    if (typeof cause === 'object' && cause !== null && 'code' in cause && cause.code === 'ENOENT')
      return null;

    throw new CliError(cliErrorCodes.productSourcesUnavailable, { cause });
  }
}

export async function captureSourceInventory(
  root: string,
  scope: ProductSourceScope['scope'],
  references: string[] = [],
) {
  const canonicalRoot = await realpath(root);
  const paths = (
    await projectGit(root, ['ls-files', '--cached', '--others', '--exclude-standard', '-z'])
  )
    .split('\0')
    .filter(Boolean);
  const visible = new Set(paths);
  const patterns = scope.sourcePatterns
    .map(normalise)
    .map((pattern) => ({ pattern, matches: picomatch(pattern, sourceGlobOptions) }));
  const selected = paths.filter(
    (path) =>
      !isExcluded(path) &&
      patterns.some(
        ({ pattern, matches }) =>
          pattern === '.' || matches(path) || path.startsWith(`${pattern}/`),
      ),
  );
  const supporting = [...scope.supportingFiles, ...references].map(normalise);

  if (supporting.some(isExcluded)) throw new CliError(cliErrorCodes.productSourcesUnavailable);
  const inventory = [...new Set([...selected, ...supporting])].sort();
  const sources = [];

  for (const path of inventory) {
    const hash = visible.has(path) ? await fingerprint(canonicalRoot, path) : null;

    if (hash !== null || supporting.includes(path)) sources.push({ path, hash });
  }

  return sources;
}

export async function captureSources(root: string, bank: ProductSourceScope) {
  return captureSourceInventory(
    root,
    bank.scope,
    bank.quiz.questions.flatMap((question) =>
      question.references.map((reference) => reference.path),
    ),
  );
}
