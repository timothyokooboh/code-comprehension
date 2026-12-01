import { realpath } from 'node:fs/promises';
import {
  evidenceKey,
  evidenceStates,
  evidenceLimits,
  type SourceReference,
  type CodeEvidence,
  type Quiz,
  type Explainer,
} from '@code-comprehension/quiz-contract';
import { git, publishedRepository } from './git.js';
import { readSource, excerpt } from './source.js';

async function repositoryContext(repo: string) {
  const root = await realpath(
    (await git(repo, ['rev-parse', '--show-toplevel'])).trim(),
  );
  const commit = (await git(root, ['rev-parse', 'HEAD'])).trim();
  const allowed = new Set(
    (
      await git(root, [
        'ls-files',
        '--cached',
        '--others',
        '--exclude-standard',
        '-z',
      ])
    ).split('\0'),
  );
  return { root, commit, allowed };
}
export async function captureEvidence(
  repo: string,
  references: SourceReference[],
): Promise<CodeEvidence[]> {
  const capturedAt = new Date().toISOString();
  const unique = [
    ...new Map(
      references.map((reference) => [evidenceKey(reference), reference]),
    ).values(),
  ].slice(0, evidenceLimits.references);
  const results = new Map<string, CodeEvidence>(
    unique.map((reference) => [
      evidenceKey(reference),
      {
        key: evidenceKey(reference),
        capturedAt,
        status: evidenceStates.unavailable,
      },
    ]),
  );
  const context = await repositoryContext(repo).catch(() => undefined);
  if (!context) return [...results.values()];
  const { root, commit, allowed } = context;
  let remoteResult: Promise<string | undefined> | undefined;
  for (const path of new Set(unique.map((reference) => reference.path))) {
    if (!allowed.has(path)) continue;
    // Process one file at a time; do not retain whole source files in the session.
    const content = await readSource(root, path).catch(() => undefined);
    if (content === undefined) continue;
    let remote: string | undefined;
    if (
      (await git(root, ['show', `${commit}:${path}`]).catch(
        () => undefined,
      )) === content
    ) {
      remoteResult ??= publishedRepository(root, commit);
      remote = await remoteResult;
    }
    for (const reference of unique.filter(
      (reference) => reference.path === path,
    )) {
      const snippet = excerpt(content, reference);
      if (!snippet) continue;
      const { focus, end, ...display } = snippet;
      const githubUrl = remote
        ? `${remote}/blob/${commit}/${path.split('/').map(encodeURIComponent).join('/')}#L${focus}${end > focus ? `-L${end}` : ''}`
        : undefined;
      results.set(evidenceKey(reference), {
        key: evidenceKey(reference),
        capturedAt,
        commit,
        status: evidenceStates.available,
        ...display,
        githubUrl,
      });
    }
  }
  return [...results.values()];
}
export async function captureQuizEvidence(quiz: Quiz, repo: string) {
  return {
    ...quiz,
    codeEvidence: await captureEvidence(
      repo,
      quiz.questions.flatMap((question) => question.references),
    ),
  };
}
export async function captureExplainerEvidence(data: Explainer, repo: string) {
  return {
    ...data,
    codeEvidence: await captureEvidence(repo, [
      ...data.companion.references,
      ...data.scenes.flatMap((scene) => scene.references),
    ]),
  };
}
