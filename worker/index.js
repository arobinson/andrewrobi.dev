// Cloudflare Worker entry: serves the demo API under /demos/2026-11/api/*
// and falls through to the static site (Workers assets) for everything else.
// With assets configured, this script only runs for requests that matched no
// static file, so the API branch is the only dynamic surface.

import data from "./data-2026-11.json";
import { handleApi } from "./api.mjs";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const r = handleApi(url.pathname, url.searchParams, data);
    if (r) {
      return new Response(JSON.stringify(r.body), {
        status: r.status,
        headers: { "Content-Type": "application/json", ...r.headers },
      });
    }
    // Per-app SPA fallback: the demo apps route client-side (e.g. /detail/5),
    // so any unmatched, extensionless path inside an app's folder serves that
    // app's index.html. This branch only runs when no static asset matched.
    const demo = url.pathname.match(/^\/demos\/2026-11\/([a-z0-9-]+)(\/|$)/);
    if (demo && demo[1] !== "api" && !/\.[a-z0-9]+$/i.test(url.pathname)) {
      return env.ASSETS.fetch(new URL(`/demos/2026-11/${demo[1]}/index.html`, url));
    }
    return env.ASSETS.fetch(request);
  },
};
