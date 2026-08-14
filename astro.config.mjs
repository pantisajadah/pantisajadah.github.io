// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import sentry from '@sentry/astro';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://sajadah.or.id',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  base: '/',
  integrations: [
    mdx(),
    sitemap(),
    sentry({
      project: 'javascript-astro',
      org: 'yayasan-sajadah',
      authToken: process.env.SENTRY_AUTH_TOKEN,
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
