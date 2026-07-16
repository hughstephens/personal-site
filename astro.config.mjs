import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static build → served from a Cloudflare Worker via Static Assets (wrangler.jsonc).
export default defineConfig({
  site: 'https://hughstephens.com',
  integrations: [sitemap()],
  build: {
    // Inline small stylesheets to cut render-blocking requests.
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
});
