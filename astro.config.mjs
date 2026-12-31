import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://agilan003.github.io';
const base = '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [sitemap()],
  redirects: {
    '/portfolio/technical-sales': '/portfolio/competitive-intelligence',
    '/portfolio/internships': '/#experience',
  },
});
