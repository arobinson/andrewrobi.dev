// Regenerates the chart/table toggle blocks in the benchmark post.
// Usage: node scripts/charts/generate.mjs
// It rewrites everything between <!-- chartblock:ID:start --> and
// <!-- chartblock:ID:end --> markers from scripts/charts/data-*.mjs.

import { readFileSync, writeFileSync } from "node:fs";
import { FRAMEWORKS, BLOCKS, SCENARIOS, RATIOS, QUADRANT } from "./data-2026-11.mjs";

const POST = "src/content/blog/frontend-framework-comparison-2026-11.md";

// ---- geometry ----
const W = 720;
const PLOT_L = 46;
const PLOT_R = 674;
const PLOT_T = 16;
const PLOT_H = 210;
const BASE = PLOT_T + PLOT_H; // 226
const NAME_Y = BASE + 18;
const VB_H = BASE + 32;
const GW = (PLOT_R - PLOT_L) / FRAMEWORKS.length;

function niceMax(v) {
  const raw = v * 1.06;
  const mag = 10 ** Math.floor(Math.log10(raw));
  for (const m of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
    if (m * mag >= raw) return m * mag;
  }
  return 10 * mag;
}

const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

function chartSVG(chart, unit) {
  const nSeries = chart.series.length;
  const max = niceMax(Math.max(...chart.series.flatMap((s) => Object.values(s.values))));
  const y = (v) => BASE - (v / max) * PLOT_H;
  const parts = [];
  parts.push(`<svg class="scvz-svg" viewBox="0 0 ${W} ${VB_H}" role="img" aria-label="${chart.title}, one column per framework">`);
  // gridlines + y labels
  for (let i = 0; i <= 4; i++) {
    const val = (max / 4) * i;
    const gy = y(val).toFixed(1);
    parts.push(`<line class="gl${i === 0 ? " base" : ""}" x1="${PLOT_L}" y1="${gy}" x2="${PLOT_R}" y2="${gy}"/>`);
    parts.push(`<text class="ax" x="${PLOT_L - 6}" y="${(+gy + 3.5).toFixed(1)}" text-anchor="end">${fmt(val)}</text>`);
  }
  FRAMEWORKS.forEach((fw, i) => {
    const cx = PLOT_L + GW * i + GW / 2;
    const bw = nSeries === 1 ? 40 : 26;
    parts.push(`<g class="c-${fw.key}${fw.preview ? " preview" : ""}">`);
    chart.series.forEach((s, si) => {
      const v = s.values[fw.key];
      const bx = nSeries === 1 ? cx - bw / 2 : cx - bw - 1 + si * (bw + 2);
      const by = y(v);
      const dim = nSeries === 2 && si === 1 ? ' style="fill-opacity:0.45"' : "";
      parts.push(
        `<rect class="bar" x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="${(BASE - by).toFixed(1)}" rx="2"${dim}>` +
          `<title>${fw.name}${fw.preview ? " (preview)" : ""} · ${s.label} ${fmt(v)} ${unit}</title></rect>`
      );
      parts.push(`<text class="vl" x="${(bx + bw / 2).toFixed(1)}" y="${(by - 4).toFixed(1)}" text-anchor="middle">${fmt(v)}</text>`);
    });
    parts.push(`<text class="nm" x="${cx.toFixed(1)}" y="${NAME_Y}" text-anchor="middle">${fw.name}${fw.preview ? "*" : ""}</text>`);
    parts.push(`</g>`);
  });
  parts.push(`</svg>`);
  return parts.join("");
}

function legendHTML(chart) {
  if (chart.series.length < 2) return "";
  const items = chart.series
    .map((s, si) => `<span class="scvz-key"><span class="scvz-swatch${si === 1 ? " dim" : ""}"></span>${s.label}</span>`)
    .join(" ");
  return `<p class="scvz-legend">${items}</p>`;
}

function tableHTML(block) {
  const cols = block.charts.flatMap((c) => c.series.map((s) => ({ s, title: s.label })));
  const mins = cols.map(({ s }) => Math.min(...Object.values(s.values)));
  const head = `<tr><th>Framework</th>${cols.map(({ title }) => `<th>${title} (${block.unit})</th>`).join("")}</tr>`;
  const rows = FRAMEWORKS.map((fw) => {
    const cells = cols
      .map(({ s }, ci) => {
        const v = s.values[fw.key];
        const b = v === mins[ci];
        return `<td>${b ? "<strong>" : ""}${fmt(v)}${b ? "</strong>" : ""}</td>`;
      })
      .join("");
    return `<tr><td>${fw.name}${fw.preview ? " <em>(preview)</em>" : ""}</td>${cells}</tr>`;
  }).join("");
  return `<table><thead>${head}</thead><tbody>${rows}</tbody></table>`;
}

function blockHTML(block) {
  const charts = block.charts.map((c) => legendHTML(c) + chartSVG(c, block.unit)).join("");
  return [
    `<div class="scvz">`,
    `<p class="scvz-tabs"><label><input type="radio" name="scvz-${block.id}" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-${block.id}" class="scvz-r" value="table"> Table</label></p>`,
    `<div class="scvz-chart">${charts}</div>`,
    `<div class="scvz-table">${tableHTML(block)}</div>`,
    `</div>`,
  ].join("\n");
}

const STYLES = `<style>
.scvz { margin: 1.1rem 0 1.6rem; --s1: #2a78d6; --s2: #eb6834; --s3: #1baf7a; --s4: #eda100; --s5: #e87ba4; --s6: #008300; --s7: #6250d6; --cz-fg: var(--fg, CanvasText); --cz-muted: var(--muted, GrayText); --cz-border: var(--border, GrayText); --cz-border-soft: var(--border-soft, rgba(128, 128, 128, 0.3)); }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .scvz { --s1: #3987e5; --s2: #d95926; --s3: #199e70; --s4: #c98500; --s5: #d55181; --s6: #008300; --s7: #9085e9; }
}
:root[data-theme="dark"] .scvz { --s1: #3987e5; --s2: #d95926; --s3: #199e70; --s4: #c98500; --s5: #d55181; --s6: #008300; --s7: #9085e9; }
.scvz .c-svelte { color: var(--s1); } .scvz .c-preact { color: var(--s2); } .scvz .c-react { color: var(--s3); }
.scvz .c-lit { color: var(--s4); } .scvz .c-vue { color: var(--s5); } .scvz .c-vapor { color: var(--s5); }
.scvz .c-solid { color: var(--s6); } .scvz .c-solid2 { color: var(--s6); } .scvz .c-angular { color: var(--s7); }
.scvz-svg { display: block; width: 100%; height: auto; min-width: 560px; }
.scvz-chart { overflow-x: auto; }
.scvz-svg text { font-family: inherit; font-size: 11px; fill: var(--cz-muted); }
.scvz-svg .vl { font-size: 10px; }
.scvz-svg .nm { fill: var(--cz-fg); }
.scvz-svg .gl { stroke: var(--cz-border-soft); }
.scvz-svg .gl.base { stroke: var(--cz-border); }
.scvz-svg .bar { fill: currentColor; }
.scvz-svg .preview .bar { fill-opacity: 0.4; stroke: currentColor; stroke-width: 1.5; stroke-dasharray: 5 3; }
.scvz-svg .dot { fill: currentColor; }
.scvz-svg .preview .dot { fill-opacity: 0.35; stroke: currentColor; stroke-width: 1.5; stroke-dasharray: 4 3; }
.scvz-tabs { display: flex; gap: 0; margin: 0 0 0.5rem; font-size: 0.82rem; }
.scvz-tabs label { border: 1px solid var(--cz-border); padding: 0.18rem 0.8rem; cursor: pointer; color: var(--cz-muted); }
.scvz-tabs label:first-child { border-radius: 6px 0 0 6px; border-right: none; }
.scvz-tabs label:last-child { border-radius: 0 6px 6px 0; }
.scvz-tabs label:has(.scvz-r:checked) { background: var(--accent-soft, rgba(128, 128, 128, 0.15)); color: var(--cz-fg); }
.scvz-tabs .scvz-r { position: absolute; opacity: 0; width: 1px; height: 1px; }
.scvz-table { display: none; }
.scvz:has(.scvz-r[value="table"]:checked) .scvz-chart { display: none; }
.scvz:has(.scvz-r[value="table"]:checked) .scvz-table { display: block; }
.scvz-legend { margin: 0 0 0.2rem; font-size: 0.78rem; color: var(--cz-muted); display: flex; gap: 1rem; }
.scvz-key { display: inline-flex; align-items: center; gap: 0.35rem; }
.scvz-swatch { width: 10px; height: 10px; border-radius: 2px; background: var(--cz-fg); opacity: 0.85; display: inline-block; }
.scvz-swatch.dim { opacity: 0.4; }
@media print {
  .scvz-tabs { display: none; }
  .scvz-chart { display: none !important; }
  .scvz-table { display: block !important; }
}
</style>`;

// ---- Key Findings ratio line chart (same geometry family as the original
// hand-written .fwchart figure; styles live in the post's static <style>) ----
function ratioFigure() {
  const X0 = 40, DX = 86;
  const RY = (r) => 20 + ((r - 0.8) * 400) / 1.4;
  const xs = SCENARIOS.map((_, i) => X0 + DX * i);
  const XEND = xs[xs.length - 1];
  const p = [];
  p.push(`<figure class="fwchart-fig">`);
  p.push(`<svg class="fwchart" viewBox="0 0 790 460" role="img" aria-label="Slowdown by scenario: one line per framework across eight scenarios" aria-describedby="fwc-d">`);
  const worst = FRAMEWORKS.reduce((a, b) => (RATIOS[a.key].overall > RATIOS[b.key].overall ? a : b));
  p.push(`<desc id="fwc-d">Line chart. The vertical axis is the slowdown ratio versus the fastest ranked framework in each scenario; up is faster. The exact numbers are in the table below the chart. ${worst.name} has the highest overall slowdown at ${RATIOS[worst.key].overall.toFixed(2)}.</desc>`);
  // axis
  p.push(`<g class="axis" font-size="11">`);
  for (const r of [1.0, 1.5, 2.0]) {
    const gy = RY(r).toFixed(1);
    p.push(`<line class="${r === 1.0 ? "floor" : ""}" x1="36" y1="${gy}" x2="650" y2="${gy}"/>`);
    p.push(`<text x="30" y="${(+gy + 4).toFixed(1)}" text-anchor="end">${r.toFixed(1)}</text>`);
  }
  p.push(`<line class="base" x1="36" y1="420" x2="650" y2="420"/>`);
  p.push(`<text x="36" y="16">▲ faster · 1.0 = fastest ranked</text>`);
  SCENARIOS.forEach((s, i) => p.push(`<text x="${xs[i]}" y="446" text-anchor="middle">${s.label}</text>`));
  p.push(`</g>`);
  // label slots: sorted by endpoint, spaced 14px
  const endSorted = [...FRAMEWORKS].sort(
    (a, b) => RATIOS[a.key][SCENARIOS.at(-1).id] - RATIOS[b.key][SCENARIOS.at(-1).id] || RATIOS[a.key].overall - RATIOS[b.key].overall
  );
  const slots = {};
  let prev = -Infinity;
  for (const fw of endSorted) {
    const nat = RY(RATIOS[fw.key][SCENARIOS.at(-1).id]);
    const slot = Math.max(nat, prev + 14);
    slots[fw.key] = slot;
    prev = slot;
  }
  // draw worst overall first so the leaders sit on top
  const drawOrder = [...FRAMEWORKS].sort((a, b) => RATIOS[b.key].overall - RATIOS[a.key].overall);
  for (const fw of drawOrder) {
    const R = RATIOS[fw.key];
    const pts = SCENARIOS.map((s, i) => [xs[i], RY(R[s.id])]);
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y.toFixed(1)}`).join(" ");
    p.push(`<g class="s c-${fw.key}${fw.preview ? " preview" : ""}">`);
    p.push(`<path class="l" d="${d}"/>`);
    p.push(`<path class="hit" d="${d}"><title>${fw.name}${fw.preview ? " (preview)" : ""} · overall slowdown ${R.overall.toFixed(2)}</title></path>`);
    SCENARIOS.forEach((s, i) => {
      p.push(
        `<circle cx="${xs[i]}" cy="${RY(R[s.id]).toFixed(1)}" r="4"><title>${fw.name} · ${s.label} ${R[s.id].toFixed(2)}</title></circle>`
      );
      if (R[s.id] >= 2.0 || R[s.id] < 1.0) {
        p.push(`<text class="pt" x="${xs[i] + 10}" y="${(RY(R[s.id]) + (R[s.id] < 1.0 ? -6 : 4)).toFixed(1)}">${R[s.id].toFixed(2)}</text>`);
      }
    });
    const natY = RY(R[SCENARIOS.at(-1).id]).toFixed(1);
    const slot = slots[fw.key].toFixed(1);
    p.push(`<path class="lead" d="M${XEND + 4} ${natY} L672 ${slot}"/>`);
    p.push(`<text class="name" x="676" y="${(+slot + 3.5).toFixed(1)}">${fw.name}${fw.preview ? "*" : ""} <tspan class="val">${R.overall.toFixed(2)}</tspan></text>`);
    p.push(`</g>`);
  }
  p.push(`</svg>`);
  p.push(
    `<figcaption>One line per framework across the eight scenarios. 1.00 is the fastest ranked framework in that scenario and up is faster, so a line's dips are its weak scenarios. Dashed lines are the two unranked previews, scored against the same baselines, which is how Solid 2 lands above the 1.00 line in expand (0.83) and pagination (0.93): a preview can beat the ranked field without setting its baselines. The label gives each framework's overall slowdown, the geometric mean of its eight ratios. Hovering a line isolates it; exact numbers are in the table below. Medians of five measured rounds on one machine against localhost; see Methodology.</figcaption>`
  );
  p.push(`</figure>`);
  return p.join("\n");
}

// ---- trade scatter: one dot per framework, two published ratio columns ----
function quadrantFigure() {
  const xs = FRAMEWORKS.map((f) => RATIOS[f.key][QUADRANT.x.scenario]);
  const ys = FRAMEWORKS.map((f) => RATIOS[f.key][QUADRANT.y.scenario]);
  const pad = 0.06;
  const xMin = Math.min(...xs, 1) - pad, xMax = Math.max(...xs) + pad;
  const yMin = Math.min(...ys, 1) - pad, yMax = Math.max(...ys) + pad;
  const X0 = 70, X1 = 640, Y0 = 26, Y1 = 384;
  // smaller ratio = faster = further right / further up
  const px = (v) => X0 + ((xMax - v) / (xMax - xMin)) * (X1 - X0);
  const py = (v) => Y0 + ((v - yMin) / (yMax - yMin)) * (Y1 - Y0);
  const p = [];
  p.push(`<figure class="fwchart-fig">`);
  p.push(`<svg class="scvz scvz-svg" viewBox="0 0 720 442" role="img" aria-label="The construction-versus-update trade: one dot per framework, creation slowdown horizontal, update slowdown vertical, faster toward the top right">`);
  const ticks = [1.0, 1.2, 1.4];
  for (const t of ticks) {
    if (t >= xMin && t <= xMax) {
      p.push(`<line class="gl${t === 1.0 ? " base" : ""}" x1="${px(t).toFixed(1)}" y1="${Y0}" x2="${px(t).toFixed(1)}" y2="${Y1}"/>`);
      p.push(`<text class="ax" x="${px(t).toFixed(1)}" y="${Y1 + 16}" text-anchor="middle">${t.toFixed(1)}</text>`);
    }
    if (t >= yMin && t <= yMax) {
      p.push(`<line class="gl${t === 1.0 ? " base" : ""}" x1="${X0}" y1="${py(t).toFixed(1)}" x2="${X1}" y2="${py(t).toFixed(1)}"/>`);
      p.push(`<text class="ax" x="${X0 - 8}" y="${(py(t) + 3.5).toFixed(1)}" text-anchor="end">${t.toFixed(1)}</text>`);
    }
  }
  p.push(`<text class="ax" x="${X0}" y="14">▲ faster updates · ${QUADRANT.y.label}</text>`);
  p.push(`<text class="ax" x="${X1}" y="${Y1 + 34}" text-anchor="end">${QUADRANT.x.label} · faster →</text>`);
  for (const fw of FRAMEWORKS) {
    const x = px(RATIOS[fw.key][QUADRANT.x.scenario]);
    const y = py(RATIOS[fw.key][QUADRANT.y.scenario]);
    const side = QUADRANT.labelSide[fw.key] ?? "right";
    const lx = side === "left" ? x - 12 : x + 12;
    p.push(`<g class="c-${fw.key}${fw.preview ? " preview" : ""}">`);
    p.push(
      `<circle class="dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"><title>${fw.name}${fw.preview ? " (preview)" : ""} · ${QUADRANT.x.scenario} ${RATIOS[fw.key][QUADRANT.x.scenario].toFixed(2)}, ${QUADRANT.y.scenario} ${RATIOS[fw.key][QUADRANT.y.scenario].toFixed(2)}</title></circle>`
    );
    p.push(`<text class="nm" x="${lx.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${side === "left" ? "end" : "start"}">${fw.name}${fw.preview ? "*" : ""}</text>`);
    p.push(`</g>`);
  }
  p.push(`</svg>`);
  p.push(
    `<figcaption>One dot per framework, placed by two columns from the table above: clear-filters slowdown (creation) runs horizontally and expand slowdown (updates) vertically, with faster toward the top right. No derived scores; each dot is published row data. Svelte sitting alone near the fast-fast corner is the overall leaderboard, explained. Dashed dots are the unranked previews.</figcaption>`
  );
  p.push(`</figure>`);
  return p.join("\n");
}

let md = readFileSync(POST, "utf8");
let replaced = 0;
md = md.replace(/<!-- chartblock:([a-z]+):start -->[\s\S]*?<!-- chartblock:\1:end -->/g, (m, id) => {
  const inner =
    id === "styles" ? STYLES : id === "ratios" ? ratioFigure() : id === "trade" ? quadrantFigure() : (() => {
      const block = BLOCKS.find((b) => b.id === id);
      if (!block) throw new Error(`no data for chartblock '${id}'`);
      return blockHTML(block);
    })();
  replaced++;
  return `<!-- chartblock:${id}:start -->\n${inner}\n<!-- chartblock:${id}:end -->`;
});
writeFileSync(POST, md);
console.log(`chartblocks regenerated: ${replaced}`);
