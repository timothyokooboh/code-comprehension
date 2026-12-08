import { test, expect } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRepository } from '../support/repository.js';
import { launchCli, runCli } from '../support/cli.js';
const fixture = JSON.parse(
  readFileSync(new URL('../fixtures/quiz.json', import.meta.url), 'utf8'),
);

test('quiz code references expand with highlighted lines, escape code, and restore keyboard focus', async ({
  page,
}, testInfo) => {
  const repo = createRepository();
  try {
    repo.write(
      'source.ts',
      'const before = 0;\nexport const message = "<img src=x onerror=alert(1)>";\nexport const retries = 3;\nconst after = 4;\n',
    );
    repo.git('add', '.');
    repo.git('commit', '-m', 'source');
    const session = JSON.parse(
      runCli(['--prepare-change', '--repo', repo.path, '--target', 'main']).stdout,
    );
    const quiz = structuredClone(fixture);
    quiz.type = 'change';
    quiz.questions[0].references = [
      {
        path: 'source.ts',
        line: 2,
        endLine: 3,
        description: 'Keeps the retry count explicit.',
      },
    ];
    writeFileSync(session.quizPath, JSON.stringify(quiz));
    const app = await launchCli(['--change-session', session.directory]);
    try {
      await page.goto(app.url);
      await page
        .getByLabel('Retry with the same payment key', { exact: true })
        .check();
      await page
        .getByLabel('Reuse the idempotency key', { exact: true })
        .check();
      await page
        .getByLabel('Record the provider response', { exact: true })
        .check();
      await page.getByRole('button', { name: 'Submit answers' }).click();
      const trigger = page.getByRole('button', {
        name: 'View supporting code in source.ts:2–3',
      });
      await trigger.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await expect(dialog.locator('.focused')).toHaveCount(2);
      await expect(dialog.locator('.hljs-keyword').first()).toBeVisible();
      await expect(dialog).toContainText('<img src=x onerror=alert(1)>');
      await expect(page.locator('img[src=x]')).toHaveCount(0);
      await expect(
        dialog.getByRole('link', { name: 'Open on GitHub' }),
      ).toHaveCount(0);
      await page.screenshot({
        path: testInfo.outputPath('code-reference.png'),
      });
      await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
      await expect(trigger).toBeFocused();
      repo.write('source.ts', 'changed source');
      await page.reload();
      await page.evaluate(() => {
        document.startViewTransition = () => { throw new Error('Code dialogs must not start a View Transition'); };
      });
      await trigger.click();
      await expect(dialog).toContainText('export const retries = 3;');
      await page.getByRole('button', { name: 'Close code reference' }).click();
      await page
        .getByRole('button', {
          name: 'View supporting code in src/payments.ts:20',
        })
        .click();
      await expect(dialog).toContainText('A code snapshot is unavailable');
      await page.setViewportSize({ width: 390, height: 844 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(390);
    } finally {
      await app.stop();
    }
  } finally {
    repo.dispose();
  }
});

test('explainer companion and scene-only references use the shared modal', async ({
  page,
}) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);
  try {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${app.url}/explainer`);
    const reference = page.getByRole('button', {
      name: 'View supporting code in packages/cli/src/server.ts:16',
      exact: true,
    });
    await reference.click();
    await expect(page.getByRole('dialog')).toContainText(
      'Captured source snapshot',
    );
    await page.keyboard.press('Escape');
    await expect(reference).toBeFocused();
  } finally {
    await app.stop();
  }
});

test('written feedback uses the question snapshot even when the reviewer omits the optional range', async ({
  page,
}) => {
  const repo = createRepository();
  try {
    repo.write('review.ts', 'const attempt = 1;\nconst rejectOld = true;\n');
    repo.git('add', '.');
    repo.git('commit', '-m', 'review source');
    const session = JSON.parse(
      runCli(['--prepare-change', '--repo', repo.path, '--target', 'main']).stdout,
    );
    const quiz = JSON.parse(
      readFileSync(
        new URL('../fixtures/mixed-quiz.json', import.meta.url),
        'utf8',
      ),
    );
    quiz.type = 'change';
    quiz.questions = quiz.questions.filter(
      (question: { type: string }) => question.type === 'written',
    );
    quiz.questions[0].references = [{ path: 'review.ts', line: 1, endLine: 2 }];
    writeFileSync(session.quizPath, JSON.stringify(quiz));
    const app = await launchCli(['--change-session', session.directory]);
    try {
      await page.goto(app.url);
      await page
        .getByRole('textbox', { name: 'Your explanation' })
        .fill('Old feedback belongs to an earlier attempt.');
      await page.getByRole('button', { name: 'Submit answers' }).click();
      const job = JSON.parse(
        runCli(['--wait-review', app.reviewSession!]).stdout,
      );
      const { answers, questionIds, ...identity } = job.submission;
      const path = `${repo.path}/feedback.json`;
      writeFileSync(
        path,
        JSON.stringify({
          ...identity,
          leaseId: job.leaseId,
          reviews: [
            {
              questionId: quiz.questions[0].id,
              verdict: 'correct',
              summary: 'You identified the boundary.',
              understood: 'Attempt identity.',
              missing: 'No gaps.',
              references: [{ path: 'review.ts', line: 1 }],
            },
          ],
        }),
      );
      const response = runCli([
        '--review-feedback',
        path,
        '--review-session',
        app.reviewSession!,
      ]);
      expect(response.status, response.stderr).toBe(0);
      await page
        .getByRole('button', { name: 'View supporting code in review.ts:1–2' })
        .click();
      await expect(page.getByRole('dialog')).toContainText(
        'const rejectOld = true;',
      );
    } finally {
      await app.stop();
    }
  } finally {
    repo.dispose();
  }
});
