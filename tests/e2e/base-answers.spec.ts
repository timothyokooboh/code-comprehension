import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { launchCli } from '../support/cli.js';

test('shared fields connect labels, help and errors while preserving textarea limits', async ({
  page,
}) => {
  const app = await launchCli(['--dev-ui', resolve('apps/web')]);

  try {
    await page.goto(app.url);
    await page.evaluate(
      async (path) => (await import(/* @vite-ignore */ path)).mount(),
      `/@fs/${resolve('packages/ui-lib/tests/answers.ts')}`,
    );
    const answer = page.getByRole('textbox', { name: 'Response' });
    await expect(answer).toHaveAccessibleDescription('Explain your reasoning');
    await answer.fill('abcdefghijklmnop');
    await expect(answer).toHaveValue('abcdefghijkl');
    await expect(answer).toHaveCSS('resize', 'none');
    await expect(answer).toHaveCSS('height', '160px');
    await page.getByRole('button', { name: 'Show error' }).click();
    await expect(answer).toHaveAccessibleDescription('More context needed');
    await expect(answer).toHaveAttribute('aria-invalid', 'true');
    await page.getByRole('button', { name: 'Lock' }).click();
    await expect(answer).not.toBeEditable();
  } finally {
    await app.stop();
  }
});

test('checkbox marks stay centered before and after submission', async ({ page }) => {
  const app = await launchCli(['--quiz', resolve('tests/fixtures/quiz.json')]);

  try {
    await page.goto(app.url);
    await page.getByRole('radio').first().check();
    const checkbox = page.getByRole('checkbox').first();
    await checkbox.check();

    for (const submitted of [false, true]) {
      if (submitted) await page.getByRole('button', { name: 'Submit answers' }).click();
      const mark = checkbox.locator('svg');
      await expect(mark).toBeVisible();
      const box = await checkbox.boundingBox();
      const icon = await mark.boundingBox();
      expect(box).not.toBeNull();
      expect(icon).not.toBeNull();
      expect(Math.abs(icon!.x + icon!.width / 2 - box!.x - box!.width / 2)).toBeLessThan(0.5);
      expect(Math.abs(icon!.y + icon!.height / 2 - box!.y - box!.height / 2)).toBeLessThan(0.5);

      if (submitted) await expect(checkbox).toBeDisabled();
    }
  } finally {
    await app.stop();
  }
});
