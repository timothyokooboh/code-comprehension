import { defineConfig, mergeConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import webConfig from '../../vite.config.ts';
export default mergeConfig(webConfig, defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  build: { outDir: fileURLToPath(new URL('../../../../artifacts/primitives-prototype', import.meta.url)), emptyOutDir: true },
  server: { host: '127.0.0.1', port: 4180 },
}));
