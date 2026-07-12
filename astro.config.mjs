// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import sentry from '@sentry/astro';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://pantisajadah.github.io',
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
