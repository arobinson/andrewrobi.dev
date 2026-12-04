// Demo API for the 2026-11 benchmark post, implementing
// public/demos/2026-11 API-CONTRACT.md (the benchmark backend's semantics).
// Pure function shared by the Cloudflare Worker (worker/index.js) and the
// astro dev middleware (astro.config.mjs). Returns null for non-API paths.

const BASE = "/demos/2026-11/api";
const CACHE = "public, max-age=300";

export function handleApi(pathname, searchParams, data) {
  if (!pathname.startsWith(BASE + "/")) return null;
  const rest = pathname.slice(BASE.length + 1).replace(/\/+$/, "");

  // Image files are static assets living under the api/ folder; let the
  // request fall through to static serving instead of answering JSON 404.
  if (rest.startsWith("images/")) return null;

  if (rest === "products") {
    const category = searchParams.get("category") ?? "all";
    const search = searchParams.get("search") ?? "";
    const skip = parseInt(searchParams.get("skip") ?? "0", 10) || 0;
    const limit = parseInt(searchParams.get("limit") ?? "50", 10) || 50;
    let rows = data;
    if (category && category !== "all") {
      const c = category.toLowerCase();
      rows = rows.filter((p) => String(p.category).toLowerCase().includes(c));
    }
    if (search) {
      const s = search.toLowerCase();
      rows = rows.filter(
        (p) =>
          String(p.product_name).toLowerCase().includes(s) ||
          String(p.category).toLowerCase().includes(s)
      );
    }
    return {
      status: 200,
      headers: { "Cache-Control": CACHE, ETag: `"products-${category}-${skip}-${limit}"` },
      body: { products: rows.slice(skip, skip + limit), total: rows.length, skip, limit },
    };
  }

  if (rest === "categories") {
    const categories = [...new Set(data.map((p) => p.category))].sort();
    return { status: 200, headers: { "Cache-Control": CACHE }, body: { categories } };
  }

  let m = rest.match(/^products\/([^/]+)\/adjacent$/);
  if (m) {
    const idx = data.findIndex((p) => String(p.id) === m[1]);
    if (idx === -1) {
      return { status: 404, headers: {}, body: { error: "Product not found" } };
    }
    return {
      status: 200,
      headers: { "Cache-Control": CACHE },
      body: {
        previousId: idx > 0 ? data[idx - 1].id : null,
        nextId: idx < data.length - 1 ? data[idx + 1].id : null,
        currentIndex: idx + 1,
        total: data.length,
      },
    };
  }

  m = rest.match(/^products\/([^/]+)$/);
  if (m) {
    const product = data.find((p) => String(p.id) === m[1]);
    if (!product) {
      return { status: 404, headers: {}, body: { error: "Product not found" } };
    }
    return {
      status: 200,
      headers: { "Cache-Control": CACHE, ETag: `"product-${m[1]}"` },
      body: product,
    };
  }

  return { status: 404, headers: {}, body: { error: "Not found" } };
}
