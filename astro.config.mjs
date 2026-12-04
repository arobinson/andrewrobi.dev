import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { handleApi } from './worker/api.mjs';

// Dev-only mirror of the Cloudflare Worker's demo API (worker/index.js), so
// the embedded benchmark demos work under `astro dev` exactly as deployed.
const demoApi = {
  name: 'demo-api-dev',
  configureServer(server) {
    const data = JSON.parse(readFileSync(new URL('./worker/data-2026-11.json', import.meta.url), 'utf8'));
    server.middlewares.use((req, res, next) => {
      const url = new URL(req.url, 'http://localhost');
      const r = handleApi(url.pathname, url.searchParams, data);
      if (r) {
        res.statusCode = r.status;
        res.setHeader('Content-Type', 'application/json');
        for (const [k, v] of Object.entries(r.headers)) res.setHeader(k, v);
        res.end(JSON.stringify(r.body));
        return;
      }
      // Per-app SPA fallback, mirroring worker/index.js: extensionless paths
      // inside a demo app's folder serve that app's index.html.
      const demo = url.pathname.match(/^\/demos\/2026-11\/([a-z0-9-]+)(\/|$)/);
      if (demo && demo[1] !== 'api' && !/\.[a-z0-9]+$/i.test(url.pathname)) {
        res.setHeader('Content-Type', 'text/html');
        res.end(readFileSync(new URL(`./public/demos/2026-11/${demo[1]}/index.html`, import.meta.url)));
        return;
      }
      next();
    });
  },
};

export default defineConfig({
  site: 'https://andrewrobi.dev',
  integrations: [sitemap()],
  vite: { plugins: [demoApi] },
});
