import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://danlogics.com',
  output: 'static',
  // /focus-areas -> dist/focus-areas.html ; .htaccess maps clean URLs to these files
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [react(), sitemap()],
  vite: {
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  },
});
