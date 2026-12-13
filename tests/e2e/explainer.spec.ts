import { test, expect } from '@playwright/test';
import { launchCli } from '../support/cli.js';

test('silent explainer supports playback, chapters and a readable companion', async ({
  page,
}, testInfo) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(`${app.url}/explainer`);
    await expect(page.getByRole('heading', { name: 'How the system works' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
    const reading = await page.locator('.reading').boundingBox();
    const player = await page.locator('.player').boundingBox();
    expect(player!.x).toBeGreaterThan(reading!.x + reading!.width);
    await page.getByRole('button', { name: 'Play', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Pause', exact: true }).click();
    await page.getByRole('combobox', { name: 'Chapters' }).click();
    await page.getByRole('option', { name: 'Reasoning stays with the agent', exact: true }).click();
    await expect(page.getByLabel('Playback position')).toHaveValue('6');
    await page.screenshot({ path: testInfo.outputPath('explainer.png') });
    const bounds = await page.getByLabel('Playback position').boundingBox();
    expect(bounds!.y + bounds!.height).toBeLessThan(768);
    await page.getByRole('button', { name: 'Replay', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'The essentials', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Source snapshot' })).toHaveCount(0);
  } finally {
    await app.stop();
  }
});

test('explainer request failures recover and the text equivalent works on mobile with reduced motion', async ({
  page,
}) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.route('**/api/explainer', (route) => route.fulfill({ status: 503 }));
    await page.goto(`${app.url}/explainer`);
    await expect(page.getByRole('alert')).toContainText('Unable to load this walkthrough');
    await page.unroute('**/api/explainer');
    await page.getByRole('button', { name: 'Retry', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
    const transcript = page.getByRole('heading', {
      name: 'Scene-by-scene explanation',
    });
    await expect(transcript).toBeAttached();
    const bounds = await transcript.locator('..').boundingBox();
    expect(bounds!.width).toBe(1);
    expect(bounds!.height).toBe(1);
    await expect(page.getByRole('heading', { name: 'The essentials' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      390,
    );
  } finally {
    await app.stop();
  }
});

test('renderer load failure leaves the readable walkthrough available and can be retried', async ({
  page,
}) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.route('**/assets/player-*.js', (route) => route.abort());
    await page.goto(`${app.url}/explainer`);
    await expect(page.getByRole('alert')).toContainText('The animation could not be displayed');
    await expect(page.getByRole('heading', { name: 'The essentials' })).toBeVisible();
    await page.unroute('**/assets/player-*.js');
    await page.getByRole('button', { name: 'Retry', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
  } finally {
    await app.stop();
  }
});

test('maximum chapter navigation fits the laptop and generated markup stays text', async ({
  page,
}) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.route('**/api/explainer', async (route) => {
      const response = await route.fetch();
      const data = await response.json();
      data.title = '<img src=x onerror=alert(1)>';
      data.scenes = Array.from({ length: 24 }, (_, index) => ({
        ...data.scenes[0],
        id: `chapter-${index}`,
        title: `${index + 1}. ${'Long chapter title '.repeat(4)}`,
        beats: [{ ...data.scenes[0].beats[0], durationSeconds: 2 }],
      }));
      await route.fulfill({ json: data });
    });
    await page.goto(`${app.url}/explainer`);
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
    await expect(page.getByRole('heading', { name: '<img src=x onerror=alert(1)>' })).toBeVisible();
    expect(await page.locator('img[src="x"]').count()).toBe(0);
    const chapters = page.getByRole('combobox', { name: 'Chapters', exact: true });
    const bounds = await chapters.boundingBox();
    expect(bounds!.y + bounds!.height).toBeLessThan(768);
    await chapters.click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await expect(chapters).toBeFocused();
    await page.keyboard.press('End');
    await expect(page.getByRole('option').last()).toHaveAttribute('data-highlighted');
    await page.keyboard.press('Enter');
    await expect(page.getByLabel('Playback position')).toHaveValue('46');
    await page.getByLabel('Playback position').focus();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByLabel('Playback position')).toHaveValue('45.9');
  } finally {
    await app.stop();
  }
});

test('visual demo playback changes frames, seeks deterministically, and stays silent', async ({
  page,
}, testInfo) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/visual-explainer.json']);

  try {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(`${app.url}/explainer`);
    const play = page.getByRole('button', { name: 'Play', exact: true });
    await expect(play).toBeEnabled();
    const canvas = page.locator('.frame canvas');
    const start = await canvas.screenshot();
    await play.click();
    await expect
      .poll(async () => Number(await page.getByLabel('Playback position').inputValue()))
      .toBeGreaterThan(0.2);
    await page.getByRole('button', { name: 'Pause', exact: true }).click();
    await page.getByLabel('Playback position').fill('9');
    await expect(page.getByLabel('Playback position')).toHaveValue('9');
    await expect.poll(async () => (await canvas.screenshot()).equals(start)).toBe(false);
    await page.screenshot({
      path: testInfo.outputPath('visual-explainer.png'),
    });
    await expect(
      page
        .locator('.sr-only')
        .getByText('You’ve got it. The attempt ID keeps old feedback out of your new sitting.', {
          exact: true,
        }),
    ).toBeAttached();
    await expect(page.locator('audio')).toHaveCount(0);
    await page.getByLabel('Playback position').fill('0');
    await expect.poll(async () => (await canvas.screenshot()).equals(start)).toBe(true);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(play).toBeEnabled();
    await page.getByLabel('Playback position').fill('5');
    await expect(page.getByLabel('Playback position')).toHaveValue('5');
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      390,
    );
  } finally {
    await app.stop();
  }
});

test('the renderer captures foundation colours at setup without changing its palette mid-playback', async ({
  page,
}) => {
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.style.setProperty('--color-flow-background', '#112233');
    });
  });
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.goto(`${app.url}/explainer`);
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
    const canvas = page.locator('canvas');
    const pixel = () =>
      canvas.evaluate((element: HTMLCanvasElement) =>
        Array.from(element.getContext('2d')!.getImageData(0, 0, 1, 1).data),
      );
    await expect.poll(pixel).toEqual([17, 34, 51, 255]);
    await page.evaluate(() =>
      document.documentElement.style.setProperty('--color-flow-background', '#abcdef'),
    );
    await page.getByLabel('Playback position').fill('5');
    await expect(page.getByLabel('Playback position')).toHaveValue('5');
    await expect.poll(pixel).toEqual([17, 34, 51, 255]);
  } finally {
    await app.stop();
  }
});

test('Flow captions reveal on the seekable timeline and hold still with reduced motion', async ({
  page,
}) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.goto(`${app.url}/explainer`);
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
    const canvas = page.locator('.frame canvas');
    const position = page.getByLabel('Playback position');
    const start = await canvas.screenshot();
    await position.fill('1.5');
    await expect.poll(async () => (await canvas.screenshot()).equals(start)).toBe(false);
    const revealed = await canvas.screenshot();
    await position.fill('2');
    await expect.poll(async () => (await canvas.screenshot()).equals(revealed)).toBe(true);
    await position.fill('0');
    await expect.poll(async () => (await canvas.screenshot()).equals(start)).toBe(true);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
    const reducedStart = await canvas.screenshot();
    await position.fill('2');
    await expect.poll(async () => (await canvas.screenshot()).equals(reducedStart)).toBe(true);
  } finally {
    await app.stop();
  }
});

test('scene library renders captured code, repairs and sampled items with reversible seeking', async ({
  page,
}, testInfo) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/scene-library-explainer.json']);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  try {
    await page.goto(`${app.url}/explainer`);
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
    const position = page.getByLabel('Playback position');
    const canvas = page.locator('.frame canvas');

    for (const [name, seconds] of [
      ['code', '10'],
      ['repair', '21'],
      ['sampling', '35'],
    ] as const) {
      await position.fill(seconds);
      await expect(position).toHaveValue(seconds);
      await page.waitForTimeout(150);
      await page.screenshot({ path: testInfo.outputPath(`${name}.png`) });
    }
    const retake = await canvas.screenshot();
    await position.fill('29');
    await expect.poll(async () => (await canvas.screenshot()).equals(retake)).toBe(false);
    await position.fill('35');
    await expect.poll(async () => (await canvas.screenshot()).equals(retake)).toBe(true);
    const transcript = page.locator('.sr-only');
    await expect(
      transcript.getByText('Structure is not factual correctness', { exact: true }),
    ).toBeAttached();
    await expect(transcript.locator('pre').first()).toContainText(
      'captureSources(project.root, bank)',
    );
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeEnabled();
    await position.fill('33');
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      390,
    );
    expect(errors).toEqual([]);
  } finally {
    await app.stop();
  }
});

test('playback icons and slider thumb remain aligned at both ends and midpoint', async ({
  page,
}) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.goto(`${app.url}/explainer`);
    const play = page.getByRole('button', { name: 'Play', exact: true });
    await expect(play).toBeEnabled();
    await expect(play.locator('svg')).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Replay', exact: true }).locator('svg'),
    ).toBeVisible();
    await play.click();
    const pause = page.getByRole('button', { name: 'Pause', exact: true });
    await expect(pause.locator('svg')).toBeVisible();
    await pause.click();
    const slider = page.getByRole('slider', { name: 'Playback position' });
    const maximum = Number(await slider.getAttribute('max'));

    for (const fraction of [0, 0.5, 1]) {
      await slider.fill(String(maximum * fraction));
      await expect
        .poll(async () => {
          const track = (await page.locator('.base-slider-track').boundingBox())!;
          const thumb = (await page.locator('.base-slider-thumb').boundingBox())!;

          return Math.max(
            Math.abs(thumb.y + thumb.height / 2 - (track.y + track.height / 2)),
            Math.abs(thumb.x + thumb.width / 2 - (track.x + track.width * fraction)),
          );
        })
        .toBeLessThan(1);
    }
    await expect(page.locator('.player')).toHaveCSS('background-color', 'rgb(240, 241, 255)');
  } finally {
    await app.stop();
  }
});

test('essentials expands and dismisses on the backdrop without dismissing on content clicks', async ({
  page,
}) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.goto(`${app.url}/explainer`);
    const expand = page.getByRole('button', { name: 'Expand essentials' });
    await expand.click();
    const dialog = page.getByRole('dialog', { name: 'The essentials', exact: true });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.essentials-content')).toContainText('agent');
    await dialog.getByRole('heading', { name: 'The essentials' }).click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(2, 2);
    await expect(dialog).not.toBeVisible();
    await expect(expand).toBeFocused();
    await expand.click();
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
  } finally {
    await app.stop();
  }
});

test('playback speed changes timeline pace and survives replay and chapter seeking', async ({
  page,
}) => {
  const app = await launchCli(['--explainer', 'tests/fixtures/explainer.json']);

  try {
    await page.goto(`${app.url}/explainer`);
    const speed = page.getByRole('combobox', { name: 'Speed', exact: true });
    await expect(speed).toBeEnabled();
    const position = page.getByLabel('Playback position');

    async function measurePace(rate: string) {
      await speed.click();
      await page.getByRole('option', { name: rate, exact: true }).click();
      await position.fill('0');
      await expect(position).toHaveValue('0');
      await page.getByRole('button', { name: 'Play', exact: true }).click();
      await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeVisible();
      const start = Number(await position.inputValue());
      // Measure wall-clock playback, not just the selected label.
      await page.waitForTimeout(1200);
      await page.getByRole('button', { name: 'Pause', exact: true }).click();

      return Number(await position.inputValue()) - start;
    }

    const slow = await measurePace('0.5×');
    const fast = await measurePace('2×');
    expect(slow).toBeGreaterThan(0);
    expect(fast).toBeGreaterThan(slow * 2);
    await page.getByRole('button', { name: 'Replay', exact: true }).click();
    await expect(speed).toContainText('2×');
    await page.getByRole('button', { name: 'Pause', exact: true }).click();
    await page.getByRole('combobox', { name: 'Chapters' }).click();
    await page.getByRole('option', { name: 'Reasoning stays with the agent', exact: true }).click();
    await expect(position).toHaveValue('6');
    await expect(speed).toContainText('2×');
  } finally {
    await app.stop();
  }
});
