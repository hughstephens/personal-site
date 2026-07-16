import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from "@astrojs/cloudflare";

// Static output (default) → deploy dist/ to Cloudflare Pages.
export default defineConfig({
  site: 'https://www.hughstephens.com',
  integrations: [sitemap()],

  build: {
    // Inline small stylesheets to cut render-blocking requests.
    inlineStylesheets: 'auto',
  },

  compressHTML: true,
  devToolbar: { enabled: false },
  adapter: cloudflare()
});