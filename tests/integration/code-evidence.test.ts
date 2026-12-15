import { readFileSync, writeFileSync, symlinkSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { test, expect } from 'vitest';
import { createRepository } from '../support/repository.js';
import { launchCli, runCli } from '../support/cli.js';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/quiz.json', import.meta.url), 'utf8'));

test('change code evidence is bounded, safe, immutable, and restored with the session', async () => {
  const repo = createRepository();
  let app: Awaited<ReturnType<typeof launchCli>> | undefined;
  let recovery: string | undefined;

  try {
    repo.write(
      'example.ts',
      Array.from({ length: 100 }, (_, i) => `export const value${i + 1} = ${i + 1};`).join('\n'),
    );
    repo.write('.gitignore', 'ignored.ts\n');
    repo.git('add', '.');
    repo.git('commit', '-m', 'source evidence');
    repo.write('ignored.ts', 'secret ignored text');
    repo.write('.env.local', 'sensitive configuration');
    symlinkSync('/etc/passwd', join(repo.path, 'outside.ts'));
    const prepared = runCli(['--prepare-change', '--repo', repo.path, '--target', 'main']);
    expect(prepared.status, prepared.stderr).toBe(0);
    const session = JSON.parse(prepared.stdout);
    const quiz = structuredClone(fixture);
    quiz.type = 'change';
    quiz.questions[0].references = [
      {
        path: 'example.ts',
        line: 10,
        endLine: 12,
        description: 'Supports the example values.',
      },
      { path: '../outside.ts' },
      { path: 'outside.ts' },
      { path: 'ignored.ts' },
      { path: '.git/config' },
      { path: 'example.ts', line: 999 },
      { path: 'example.ts', line: 1, endLine: 100 },
      { path: '.env.local' },
    ];
    quiz.codeEvidence = [
      {
        key: 'forged',
        status: 'available',
        capturedAt: new Date().toISOString(),
        lines: ['fake source'],
      },
    ];
    writeFileSync(session.quizPath, JSON.stringify(quiz));
    app = await launchCli(['--change-session', session.directory]);
    recovery = app.reviewSession!;
    const served = await (await fetch(`${app.url}/api/quiz`)).json();
    expect(served.codeEvidence[0]).toMatchObject({
      status: 'available',
      startLine: 7,
      lines: expect.arrayContaining(['export const value10 = 10;']),
    });
    expect(
      served.codeEvidence
        .slice(1, 6)
        .every((item: { status: string }) => item.status === 'unavailable'),
    ).toBe(true);
    expect(served.codeEvidence[6]).toMatchObject({ truncated: true });
    expect(served.codeEvidence[7].status).toBe('unavailable');
    expect(JSON.stringify(served)).not.toContain('sensitive configuration');
    expect(served.codeEvidence[6].lines.length).toBeLessThanOrEqual(46);
    expect(JSON.stringify(served)).not.toContain('fake source');
    repo.write('example.ts', 'changed after launch');
    expect((await (await fetch(`${app.url}/api/quiz`)).json()).codeEvidence).toEqual(
      served.codeEvidence,
    );
    await app.stop('SIGKILL');
    app = undefined;
    app = await launchCli(['--resume-review', recovery]);
    expect((await (await fetch(`${app.url}/api/quiz`)).json()).codeEvidence).toEqual(
      served.codeEvidence,
    );
  } finally {
    await app?.stop();

    if (recovery) runCli(['--close-review', recovery]);
    repo.dispose();
  }
});

test('GitHub links require an advertised commit and identical committed file contents', async () => {
  const repo = createRepository();
  const shim = mkdtempSync(join(tmpdir(), 'evidence-git-'));

  try {
    repo.write('clean.ts', 'export const clean = true;\n');
    repo.write('dirty.ts', 'export const changed = false;\n');
    repo.git('add', '.');
    repo.git('commit', '-m', 'published source');
    const commit = repo.git('rev-parse', 'HEAD').trim();
    repo.git('remote', 'add', 'origin', 'git@github.com:example/project.git');
    repo.write('dirty.ts', 'export const changed = true;\n');
    const actualGit = execFileSync('/usr/bin/which', ['git'], {
      encoding: 'utf8',
    }).trim();
    writeFileSync(
      join(shim, 'git'),
      `#!/bin/sh\nif [ "$3" = "ls-remote" ]; then printf '%s\\trefs/heads/main\\n' "$EVIDENCE_REMOTE_COMMIT"; else exec '${actualGit}' "$@"; fi\n`,
      { mode: 0o755 },
    );
    const env = {
      ...process.env,
      PATH: `${shim}:${process.env.PATH}`,
      EVIDENCE_REMOTE_COMMIT: commit,
    };
    const session = JSON.parse(
      runCli(['--prepare-change', '--repo', repo.path, '--target', 'main'], env).stdout,
    );
    const quiz = structuredClone(fixture);
    quiz.type = 'change';
    quiz.questions[0].references = [
      { path: 'clean.ts', line: 1 },
      { path: 'dirty.ts', line: 1 },
    ];
    writeFileSync(session.quizPath, JSON.stringify(quiz));
    const app = await launchCli(['--change-session', session.directory], env);

    try {
      const data = await (await fetch(`${app.url}/api/quiz`)).json();
      expect(data.codeEvidence[0].githubUrl).toBe(
        `https://github.com/example/project/blob/${commit}/clean.ts#L1`,
      );
      expect(data.codeEvidence[1].githubUrl).toBeUndefined();
    } finally {
      await app.stop();
    }
    const next = JSON.parse(
      runCli(['--prepare-change', '--repo', repo.path, '--target', 'main'], env).stdout,
    );
    writeFileSync(next.quizPath, JSON.stringify(quiz));
    const local = await launchCli(['--change-session', next.directory], {
      ...env,
      EVIDENCE_REMOTE_COMMIT: '0'.repeat(40),
    });

    try {
      expect(
        (await (await fetch(`${local.url}/api/quiz`)).json()).codeEvidence[0].githubUrl,
      ).toBeUndefined();
    } finally {
      await local.stop();
    }
  } finally {
    repo.dispose();
    rmSync(shim, { recursive: true, force: true });
  }
});
