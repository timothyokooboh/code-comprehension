import { access } from 'node:fs/promises';
import type { Server } from 'node:http';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { createServer } from 'vite';
import { cliErrorCodes } from './constants.js';
import { CliError } from './errors.js';

export async function startDevelopmentUi(directory: string, server: Server) {
  try {
    const root = resolve(directory);
    await access(join(root, 'index.html'));
    // Resolve from the developer's UI workspace; Vite is not a runtime dependency.
    const require = createRequire(join(root, 'package.json'));
    const vite = (await import(pathToFileURL(require.resolve('vite')).href)) as {
      createServer: typeof createServer;
    };

    return await vite.createServer({
      root,
      server: { middlewareMode: true, hmr: { server }, cors: false },
    });
  } catch (cause) {
    throw new CliError(cliErrorCodes.developmentUiUnavailable, { cause });
  }
}
