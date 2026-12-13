import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { launchCli } from '../support/cli.js';

test('shared playback controls support keyboard selection, decimal bounds and disabled state', async ({
  page,
}) => {
  const app = await launchCli(['--dev-ui', resolve('apps/web')]);

  try {
    await page.goto(app.url);
    await page.evaluate(
      async (path) => (await import(/* @vite-ignore */ path)).mount(),
      `/@fs/${resolve('packages/ui-lib/tests/playback.ts')}`,
    );
    const select = page.getByRole('combobox', { name: 'Chapter' });
    await select.press('Space');
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await expect(select).toContainText('Last');
    const slider = page.getByRole('slider', { name: 'Position' });
    await slider.press('ArrowRight');
    await expect(slider).toHaveValue('0.6');
    await slider.press('Home');
    await expect(slider).toHaveValue('0');
    await slider.press('End');
    await expect(slider).toHaveValue('2');
    await slider.press('ArrowRight');
    await expect(slider).toHaveValue('2');
    await page.getByRole('button', { name: 'Disable controls' }).click();
    await expect(select).toBeDisabled();
    await expect(slider).toBeDisabled();
  } finally {
    await app.stop();
  }
});
