import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { launchCli } from '../support/cli.js';

test('shared buttons preserve native activation, form types, and disabled behaviour', async ({
  page,
}) => {
  const app = await launchCli(['--dev-ui', resolve('apps/web')]);

  try {
    await page.goto(app.url);
    await page.evaluate(
      async (path) => (await import(/* @vite-ignore */ path)).mount(),
      `/@fs/${resolve('packages/ui-lib/tests/buttons.ts')}`,
    );
    const action = page.getByRole('button', { name: 'Action', exact: true });
    await action.click();
    await action.press('Enter');
    await action.press('Space');
    await expect(page.getByRole('status', { name: 'Clicks' })).toHaveText('1,0,0');
    await expect(page.getByRole('status', { name: 'Submissions' })).toHaveText('0');
    await page.getByRole('button', { name: 'Submit', exact: true }).press('Enter');
    await expect(page.getByRole('status', { name: 'Submissions' })).toHaveText('1');
    const disabled = page.getByRole('button', { name: 'Disabled', exact: true });
    await expect(disabled).toBeDisabled();
    await disabled.evaluate((element: HTMLButtonElement) => element.click());
    await expect(page.getByRole('status', { name: 'Clicks' })).toHaveText('1,0,0');
  } finally {
    await app.stop();
  }
});
