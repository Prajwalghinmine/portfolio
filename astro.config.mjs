import { defineConfig } from 'astro/config';

// Set SITE_URL when you have your own domain. Vercel supplies its address by itself.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export default defineConfig({
  site: process.env.SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:4321'),
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});
