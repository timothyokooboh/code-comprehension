import { defineConfig, mergeConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import webConfig from '../vite.config.ts';

export default mergeConfig(
  webConfig,
  defineConfig({
    root: fileURLToPath(new URL('.', import.meta.url)),
    base: `${process.env.DOCS_BASE || '/'}demos/`,
    build: {
      outDir: fileURLToPath(new URL('../../docs/public/demos', import.meta.url)),
      emptyOutDir: true,
    },
  }),
);
