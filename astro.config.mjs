import path from 'node:path';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [tailwind(), react(), sitemap()],
  site: 'https://uzera.ai',
  outDir: 'dist',
  prefetch: {
    prefetchAll: true,
  },
  build: {
    format: 'directory',
  },
  trailingSlash: 'never',
  vite: {
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
  },
});
