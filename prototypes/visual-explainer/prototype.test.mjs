import { test } from 'node:test';
import { createRequire } from 'node:module';
const { chromium, expect } = createRequire(
  new URL('../../package.json', import.meta.url),
)('@playwright/test');
test('visual walkthrough supports continuous playback, seeking, replay, and optional music', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 768 },
    });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('http://127.0.0.1:5179');
    await expect(page.getByLabel('Background music')).not.toBeChecked();
    await page.getByRole('button', { name: 'Play', exact: true }).click();
    await expect
      .poll(() => page.locator('#timeline').inputValue())
      .not.toBe('0');
    await page.getByRole('button', { name: 'Pause', exact: true }).click();
    await page.locator('#timeline').fill('29');
    await expect(page.locator('#feedback')).toBeVisible();
    await page.screenshot({ path: '/tmp/visual-explainer.png' });
    await page.getByLabel('Background music').check();
    await page.getByRole('button', { name: 'Replay', exact: true }).click();
    await expect(page.locator('#feedback')).toBeHidden();
    await page.getByRole('button', { name: 'Pause', exact: true }).click();
    await page.getByLabel('Background music').uncheck();
    await expect(page.locator('#notice')).toBeEmpty();
    if (errors.length) throw new Error(errors.join('\n'));
    await page.setViewportSize({ width: 390, height: 844 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(390);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(page.locator('#answer')).toContainText(
      'A retake creates a new attempt.',
    );
  } finally {
    await browser.close();
  }
});
