import { projectRoot, output } from './constants.ts';
import { build } from 'esbuild';
import { chmod, cp, rm } from 'node:fs/promises';

await rm(output, { recursive: true, force: true });

await build({
  absWorkingDir: projectRoot,
  entryPoints: ['packages/cli/src/index.ts'],
  outfile: 'packages/cli/dist/index.js',
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  external: ['open', 'commander'],
});

await cp(new URL('../apps/web/dist/', import.meta.url), new URL('web/', output), {
  recursive: true,
});

await chmod(new URL('index.js', output), 0o755);
