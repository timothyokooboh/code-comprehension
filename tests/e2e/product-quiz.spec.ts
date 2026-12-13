import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRepository } from '../support/repository.js';
import { launchCli, runCli } from '../support/cli.js';

for (const kind of ['module', 'general'] as const) {
  test(`takes a ${kind} product assessment from its saved project bank`, async ({ page }) => {
    const repo = createRepository();
    const quiz = JSON.parse(
      readFileSync(new URL('../fixtures/quiz.json', import.meta.url), 'utf8'),
    );

    for (const question of quiz.questions) question.references = [{ path: 'payment.ts' }];
    const name = kind === 'module' ? 'Payment retries' : 'System overview';

    try {
      repo.write(
        'generated.json',
        JSON.stringify({
          version: 1,
          id: kind,
          scope: {
            kind,
            ...(kind === 'general' ? { focus: 'system_architecture_v1' } : {}),
            name,
            description: 'Payment behaviour',
            sourcePatterns: ['payment.ts'],
            supportingFiles: [],
          },
          quiz: { ...quiz, type: 'product', title: name },
        }),
      );
      expect(runCli(['--configure-product', 'local', '--repo', repo.path]).status).toBe(0);
      expect(
        runCli(['--save-product', join(repo.path, 'generated.json'), '--repo', repo.path]).status,
      ).toBe(0);
      const app = await launchCli(['--product-bank', kind, '--repo', repo.path]);

      try {
        await page.goto(app.url);
        await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
        await expect(
          page.getByText(`Scope: ${kind === 'general' ? 'General system architecture' : name}`, {
            exact: true,
          }),
        ).toBeVisible();
        await expect(page.getByRole('region', { name: 'Change comparison' })).toHaveCount(0);
        await page.getByRole('radio').first().check();
        await page.getByRole('checkbox', { name: 'Reuse the idempotency key' }).check();
        await page.getByRole('checkbox', { name: 'Record the provider response' }).check();
        await page.getByRole('button', { name: 'Submit answers' }).click();
        await expect(page.getByRole('heading', { name: 'Score: 2 of 2 (100%)' })).toBeVisible();
        const previousQuestions = await page.locator('legend').allTextContents();
        await page.getByRole('button', { name: 'Retake quiz' }).click();
        await expect(page.locator('fieldset')).toHaveCount(2);
        const repeatedQuestions = await page.locator('legend').allTextContents();
        const prompts = (items: string[]) =>
          items.map((value) => value.replace(/^\d+\. /, '')).sort();
        expect(prompts(repeatedQuestions)).toEqual(prompts(previousQuestions));
        expect(repeatedQuestions).not.toEqual(previousQuestions);
        await expect(page.getByRole('radio').first()).not.toBeChecked();
      } finally {
        await app.stop();
      }
      const bank = JSON.parse(
        readFileSync(join(repo.path, `.comprehension/cache/${kind}.json`), 'utf8'),
      );
      expect(Object.keys(bank).sort()).toEqual(['id', 'quiz', 'scope', 'sources', 'version']);
    } finally {
      repo.dispose();
    }
  });
}
