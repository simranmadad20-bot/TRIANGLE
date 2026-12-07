import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const rawSiteUrl = (process.env.PUBLIC_SITE_URL ?? '').trim().replace(/\/+$/, '');
const hasValidSiteUrl = /^https?:\/\/[^/\s]+/i.test(rawSiteUrl);

export default defineConfig({
  output: 'static',
  ...(hasValidSiteUrl ? { site: rawSiteUrl } : {}),
  integrations: hasValidSiteUrl ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
