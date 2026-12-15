import { writeDependencyNotices } from './dependency-notices.mjs';
import { projectRoot, output } from './constants.ts';
import { build } from 'esbuild';
import { chmod, cp, rm } from 'node:fs/promises';

await rm(output, { recursive: true, force: true });

const { metafile } = await build({
  absWorkingDir: projectRoot,
  entryPoints: ['packages/cli/src/index.ts'],
  outfile: 'packages/cli/dist/index.js',
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  banner: {
    js: "import {createRequire as makeRequire} from 'node:module'; const require = makeRequire(import.meta.url);",
  },
  metafile: true,
});

await cp(new URL('../apps/web/dist/', import.meta.url), new URL('web/', output), {
  recursive: true,
});

await chmod(new URL('index.js', output), 0o755);
await writeDependencyNotices(metafile.inputs);
