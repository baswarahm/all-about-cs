// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

// The old site's folder (one level up from site/). src/data/legacy.ts reads its data files at build time.
process.env.LEGACY_ROOT = fileURLToPath(new URL('..', import.meta.url));

// SITE_BASE=/next/ builds the preview that lives at cs2627.dev/next/ (phase 8).
export default defineConfig({
  site: 'https://cs2627.dev',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
