import { test, expect } from '@playwright/test';

test('mobile playback keeps controls compact and accessible', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const demo = page.frameLocator('iframe');
  const play = demo.getByRole('button', { name: 'Play', exact: true });
  await expect(play).toBeEnabled();
  await expect(play.locator('span')).toBeHidden();
  const controls = await demo.locator('.controls').boundingBox();
  const frame = await demo.locator('.frame').boundingBox();
  const chapters = await demo.locator('.chapters').boundingBox();
  expect(frame!.height).toBeGreaterThan(controls!.height + chapters!.height);
  expect((await play.boundingBox())!.width).toBeGreaterThanOrEqual(44);
  await play.click();
  await demo.getByRole('button', { name: 'Pause', exact: true }).click();
  await demo.getByRole('button', { name: 'Replay', exact: true }).click();
  await expect(demo.getByRole('button', { name: 'Pause', exact: true })).toBeVisible();
  await demo.getByRole('combobox').click();
  await expect(demo.getByRole('option').first()).toBeVisible();
});

test('the explainer plays, pauses and exposes chapter navigation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  const demo = page.frameLocator('iframe');
  const play = demo.getByRole('button', { name: 'Play', exact: true });
  await expect(play).toBeEnabled();
  await expect(play).toHaveCSS('border-top-width', '1px');
  await play.click();
  await expect(demo.locator('output')).not.toHaveText('0:00 / 0:30');
  await demo.getByRole('button', { name: 'Pause', exact: true }).click();
  await expect(play).toBeVisible();
  await expect(demo.getByRole('combobox')).toBeVisible();
  await demo.getByRole('button', { name: 'Replay', exact: true }).click();
  await expect(demo.getByRole('button', { name: 'Pause', exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test('the static quiz scores answers, opens evidence and retakes without an API', async ({
  page,
}) => {
  const apiRequests: string[] = [];
  const errors: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/')) apiRequests.push(request.url());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/guide/quizzes');
  const demo = page.frameLocator('iframe');
  await expect(demo.locator('legend').first()).toHaveCSS('font-size', '19px');
  await demo.getByRole('radio').first().check();
  await demo.getByRole('checkbox').first().check();
  await demo.getByRole('checkbox').nth(1).check();
  await demo.getByRole('button', { name: /Submit answers/ }).click();
  await expect(demo.getByText(/Score: 2 of 2/)).toBeVisible();
  await demo.getByRole('button', { name: /packages\/quiz-contract\/src\/quiz.ts/ }).click();
  await expect(demo.getByRole('dialog')).toBeVisible();
  await expect(
    demo
      .getByRole('dialog')
      .getByText(/correctOptionIds/)
      .first(),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await demo.getByRole('button', { name: /Retake quiz/ }).click();
  await expect(demo.getByRole('button', { name: /Submit answers/ })).toBeDisabled();
  expect(apiRequests).toEqual([]);
  expect(errors).toEqual([]);
});
