import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const output = resolve('artifacts/launch-video');
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1800, height: 1200 },
    acceptDownloads: true,
  });
  await page.goto('http://127.0.0.1:4193/prototypes/launch-video/');
  await page.waitForFunction(() => window.prototype);
  const downloadReady = page.waitForEvent('download', { timeout: 90_000 });
  await page.getByRole('button', { name: 'Download video', exact: true }).click();
  const download = await downloadReady;
  const file = resolve(output, download.suggestedFilename());
  await download.saveAs(file);
  console.log(file);
} finally {
  await browser.close();
}
