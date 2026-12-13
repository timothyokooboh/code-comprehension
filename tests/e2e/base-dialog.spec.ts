import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { launchCli } from '../support/cli.js';

test('interrupted dialog transitions and disposal release focus, inertness and scrolling', async ({
  page,
}) => {
  const app = await launchCli(['--dev-ui', resolve('apps/web')]);

  try {
    await page.addInitScript(() => {
      const start = document.startViewTransition.bind(document);
      document.startViewTransition = (update) => {
        const transition = start(update);
        Reflect.set(
          window,
          'snapshotReady',
          transition.ready.catch(() => {}),
        );

        return transition;
      };
    });
    await page.goto(app.url);
    await page.addStyleTag({
      content: '::view-transition-group(*) { animation-duration: 2s !important; }',
    });
    await page.evaluate(
      async (path) => (await import(/* @vite-ignore */ path)).mount(),
      `/@fs/${resolve('packages/ui-lib/tests/dialog.ts')}`,
    );
    const trigger = page.getByRole('button', { name: 'Open viewer' });
    const close = page.getByRole('button', { name: 'Close viewer' });
    const dialog = page.getByRole('dialog', { name: 'Viewer' });

    for (let attempt = 0; attempt < 3; attempt++) {
      await trigger.click();
      await expect(dialog).toBeVisible();
      await page.evaluate(() => Reflect.get(window, 'snapshotReady'));
      await close.click({ force: true });
      await expect(dialog).not.toBeVisible();
      await expect(trigger).toBeFocused();
    }
    await trigger.press('Enter');
    await expect(close).toBeFocused();
    await page.getByRole('button', { name: 'Remove viewer' }).click();
    await expect(dialog).toHaveCount(0);
    await page.getByRole('button', { name: 'Background action' }).click();
    await expect(page.getByRole('button', { name: 'Background action' })).toBeFocused();
    expect(
      await page.evaluate(() => [
        document.body.style.overflow,
        document.documentElement.style.overflow,
      ]),
    ).toEqual(['', '']);
  } finally {
    await app.stop();
  }
});
