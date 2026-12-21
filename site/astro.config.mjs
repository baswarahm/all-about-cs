// @ts-check
import { defineConfig } from 'astro/config';

// SITE_BASE=/next/ builds the preview that lives at cs2627.dev/next/ (phase 8).
export default defineConfig({
  site: 'https://cs2627.dev',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
