import { test, expect } from '@playwright/test';

test('mobile playback keeps controls compact and accessible', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/skills/product-explainer');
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
  await demo.getByRole('combobox', { name: 'Chapters', exact: true }).click();
  await expect(demo.getByRole('option').first()).toBeVisible();
});

test('the explainer plays, pauses and exposes chapter navigation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/skills/product-explainer');
  const demo = page.frameLocator('iframe');
  const play = demo.getByRole('button', { name: 'Play', exact: true });
  await expect(play).toBeEnabled();
  await expect(play).toHaveCSS('border-top-width', '1px');
  await play.click();
  await expect(demo.locator('output')).not.toHaveText('0:00 / 0:30');
  await demo.getByRole('button', { name: 'Pause', exact: true }).click();
  await expect(play).toBeVisible();
  await expect(demo.getByRole('combobox', { name: 'Chapters', exact: true })).toBeVisible();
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

for (const width of [1440, 390]) {
  test(`homepage launch video plays and seeks at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    const video = page.locator('video');
    await expect(video).toHaveAttribute('controls', '');
    await expect(video).toHaveAttribute('playsinline', '');
    await expect(video).toHaveAttribute('poster', /code-comprehension-intro\.png$/);
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement) => el.duration))
      .toBeGreaterThan(71);
    expect(await video.evaluate((el: HTMLVideoElement) => el.duration)).toBeLessThanOrEqual(73);
    await video.evaluate((el: HTMLVideoElement) => el.play());
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime))
      .toBeGreaterThan(0);
    await video.evaluate((el: HTMLVideoElement) => {
      el.pause();
      el.currentTime = 8;
    });
    await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.seeking)).toBe(false);
    expect(await video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeCloseTo(8, 1);
    await page.getByText('Read the video transcript', { exact: true }).click();
    await expect(page.getByText(/Your agent wrote it. Can you explain it?/)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
  });
}
