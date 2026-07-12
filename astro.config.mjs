// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import sentry from '@sentry/astro';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');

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
      authToken: env.SENTRY_AUTH_TOKEN,
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
