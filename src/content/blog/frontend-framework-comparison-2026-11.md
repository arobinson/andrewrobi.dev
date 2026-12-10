---
title: "Frontend Framework Performance, Remeasured"
description: "The December benchmark rerun on current releases: Vue and Preact join the ranking, Vue Vapor and Solid 2 preview, and corrections that favored some frameworks and hurt others."
pubDate: 2026-12-03
tags: ["benchmark", "performance", "angular", "react", "solid", "svelte", "lit", "vue", "preact"]
ogImage: /og/frontend-framework-comparison-2026-11.png
---

This benchmark exists because of a problem at work. The Angular application
I build on showed performance issues, and when I went looking for
benchmarks that could tell me how much of that was the framework, nothing
matched the shape of the problem: the comparisons I found measure a
framework rendering one large list through a handful of component types,
while the screens I work on put a large number of small components of many
different types on the page at once, behind client-side routing. So I
built the test case I could not find: an application shaped like those
screens.

[Last December I measured five frontend frameworks](/blog/frontend-framework-comparison-2025-12/)
against that application and published the results. This is the rerun: the same
application, current stable releases, two new ranked entries, two previews of
major versions that have not shipped yet, a rebuilt harness, and corrections
to the December results that favored some frameworks and hurt others. Every
framework's numbers moved between the two runs, some far more than others.
December's numbers stay published as they were, versioned as 2025-12; this
run is 2026-11.

## Key Findings

Every number in this chart, and in the table below it, is a slowdown
ratio: that framework's median
time for a scenario divided by the fastest ranked framework's median for
the same scenario. A 1.00 ties the fastest ranked framework in that
scenario; a 1.52 is 52% slower than it. Only the unranked previews can land
below 1.00, because they are scored against the ranked baselines without
being allowed to set them: Solid 2 does it twice this run, 0.83 in expand
and 0.93 in pagination. The first column, the overall slowdown, is the
geometric mean of the eight scenario ratios (multiply them, take the eighth
root), so a 1.19 reads as typically 19% slower than the front of the field.
The raw data files call this number the composite score. Entries marked
*preview* are not ranked, but are scored against the same baselines.

<!-- chartblock:ratios:start -->
<figure class="fwchart-fig">
<svg class="fwchart" viewBox="0 0 790 460" role="img" aria-label="Slowdown by scenario: one line per framework across eight scenarios" aria-describedby="fwc-d">
<desc id="fwc-d">Line chart. The vertical axis is the slowdown ratio versus the fastest ranked framework in each scenario; up is faster. The exact numbers are in the table below the chart. Angular has the highest overall slowdown at 1.43.</desc>
<g class="axis" font-size="11">
<line class="floor" x1="36" y1="77.1" x2="650" y2="77.1"/>
<text x="30" y="81.1" text-anchor="end">1.0</text>
<line class="" x1="36" y1="220.0" x2="650" y2="220.0"/>
<text x="30" y="224.0" text-anchor="end">1.5</text>
<line class="" x1="36" y1="362.9" x2="650" y2="362.9"/>
<text x="30" y="366.9" text-anchor="end">2.0</text>
<line class="base" x1="36" y1="420" x2="650" y2="420"/>
<text x="36" y="16">▲ faster · 1.0 = fastest ranked</text>
<text x="40" y="446" text-anchor="middle">Load</text>
<text x="126" y="446" text-anchor="middle">Filter</text>
<text x="212" y="446" text-anchor="middle">Clear</text>
<text x="298" y="446" text-anchor="middle">Expand</text>
<text x="384" y="446" text-anchor="middle">To detail</text>
<text x="470" y="446" text-anchor="middle">Back</text>
<text x="556" y="446" text-anchor="middle">Page</text>
<text x="642" y="446" text-anchor="middle">Detail cycle</text>
</g>
<g class="s c-angular">
<path class="l" d="M40 394.3 L126 142.9 L212 177.1 L298 177.1 L384 148.6 L470 320.0 L556 220.0 L642 100.0"/>
<path class="hit" d="M40 394.3 L126 142.9 L212 177.1 L298 177.1 L384 148.6 L470 320.0 L556 220.0 L642 100.0"><title>Angular · overall slowdown 1.43</title></path>
<circle cx="40" cy="394.3" r="4"><title>Angular · Load 2.11</title></circle>
<text class="pt" x="50" y="398.3">2.11</text>
<circle cx="126" cy="142.9" r="4"><title>Angular · Filter 1.23</title></circle>
<circle cx="212" cy="177.1" r="4"><title>Angular · Clear 1.35</title></circle>
<circle cx="298" cy="177.1" r="4"><title>Angular · Expand 1.35</title></circle>
<circle cx="384" cy="148.6" r="4"><title>Angular · To detail 1.25</title></circle>
<circle cx="470" cy="320.0" r="4"><title>Angular · Back 1.85</title></circle>
<circle cx="556" cy="220.0" r="4"><title>Angular · Page 1.50</title></circle>
<circle cx="642" cy="100.0" r="4"><title>Angular · Detail cycle 1.08</title></circle>
<path class="lead" d="M646 100.0 L672 175.1"/>
<text class="name" x="676" y="178.6">Angular <tspan class="val">1.43</tspan></text>
</g>
<g class="s c-vapor preview">
<path class="l" d="M40 314.3 L126 194.3 L212 208.6 L298 142.9 L384 97.1 L470 220.0 L556 231.4 L642 91.4"/>
<path class="hit" d="M40 314.3 L126 194.3 L212 208.6 L298 142.9 L384 97.1 L470 220.0 L556 231.4 L642 91.4"><title>Vue Vapor (preview) · overall slowdown 1.36</title></path>
<circle cx="40" cy="314.3" r="4"><title>Vue Vapor · Load 1.83</title></circle>
<circle cx="126" cy="194.3" r="4"><title>Vue Vapor · Filter 1.41</title></circle>
<circle cx="212" cy="208.6" r="4"><title>Vue Vapor · Clear 1.46</title></circle>
<circle cx="298" cy="142.9" r="4"><title>Vue Vapor · Expand 1.23</title></circle>
<circle cx="384" cy="97.1" r="4"><title>Vue Vapor · To detail 1.07</title></circle>
<circle cx="470" cy="220.0" r="4"><title>Vue Vapor · Back 1.50</title></circle>
<circle cx="556" cy="231.4" r="4"><title>Vue Vapor · Page 1.54</title></circle>
<circle cx="642" cy="91.4" r="4"><title>Vue Vapor · Detail cycle 1.05</title></circle>
<path class="lead" d="M646 91.4 L672 161.1"/>
<text class="name" x="676" y="164.6">Vue Vapor* <tspan class="val">1.36</tspan></text>
</g>
<g class="s c-solid">
<path class="l" d="M40 222.9 L126 282.9 L212 205.7 L298 94.3 L384 91.4 L470 265.7 L556 77.1 L642 80.0"/>
<path class="hit" d="M40 222.9 L126 282.9 L212 205.7 L298 94.3 L384 91.4 L470 265.7 L556 77.1 L642 80.0"><title>Solid · overall slowdown 1.28</title></path>
<circle cx="40" cy="222.9" r="4"><title>Solid · Load 1.51</title></circle>
<circle cx="126" cy="282.9" r="4"><title>Solid · Filter 1.72</title></circle>
<circle cx="212" cy="205.7" r="4"><title>Solid · Clear 1.45</title></circle>
<circle cx="298" cy="94.3" r="4"><title>Solid · Expand 1.06</title></circle>
<circle cx="384" cy="91.4" r="4"><title>Solid · To detail 1.05</title></circle>
<circle cx="470" cy="265.7" r="4"><title>Solid · Back 1.66</title></circle>
<circle cx="556" cy="77.1" r="4"><title>Solid · Page 1.00</title></circle>
<circle cx="642" cy="80.0" r="4"><title>Solid · Detail cycle 1.01</title></circle>
<path class="lead" d="M646 80.0 L672 105.1"/>
<text class="name" x="676" y="108.6">Solid <tspan class="val">1.28</tspan></text>
</g>
<g class="s c-lit">
<path class="l" d="M40 145.7 L126 160.0 L212 125.7 L298 160.0 L384 105.7 L470 265.7 L556 220.0 L642 77.1"/>
<path class="hit" d="M40 145.7 L126 160.0 L212 125.7 L298 160.0 L384 105.7 L470 265.7 L556 220.0 L642 77.1"><title>Lit · overall slowdown 1.27</title></path>
<circle cx="40" cy="145.7" r="4"><title>Lit · Load 1.24</title></circle>
<circle cx="126" cy="160.0" r="4"><title>Lit · Filter 1.29</title></circle>
<circle cx="212" cy="125.7" r="4"><title>Lit · Clear 1.17</title></circle>
<circle cx="298" cy="160.0" r="4"><title>Lit · Expand 1.29</title></circle>
<circle cx="384" cy="105.7" r="4"><title>Lit · To detail 1.10</title></circle>
<circle cx="470" cy="265.7" r="4"><title>Lit · Back 1.66</title></circle>
<circle cx="556" cy="220.0" r="4"><title>Lit · Page 1.50</title></circle>
<circle cx="642" cy="77.1" r="4"><title>Lit · Detail cycle 1.00</title></circle>
<path class="lead" d="M646 77.1 L672 77.1"/>
<text class="name" x="676" y="80.6">Lit <tspan class="val">1.27</tspan></text>
</g>
<g class="s c-vue">
<path class="l" d="M40 168.6 L126 191.4 L212 197.1 L298 154.3 L384 77.1 L470 151.4 L556 240.0 L642 82.9"/>
<path class="hit" d="M40 168.6 L126 191.4 L212 197.1 L298 154.3 L384 77.1 L470 151.4 L556 240.0 L642 82.9"><title>Vue · overall slowdown 1.27</title></path>
<circle cx="40" cy="168.6" r="4"><title>Vue · Load 1.32</title></circle>
<circle cx="126" cy="191.4" r="4"><title>Vue · Filter 1.40</title></circle>
<circle cx="212" cy="197.1" r="4"><title>Vue · Clear 1.42</title></circle>
<circle cx="298" cy="154.3" r="4"><title>Vue · Expand 1.27</title></circle>
<circle cx="384" cy="77.1" r="4"><title>Vue · To detail 1.00</title></circle>
<circle cx="470" cy="151.4" r="4"><title>Vue · Back 1.26</title></circle>
<circle cx="556" cy="240.0" r="4"><title>Vue · Page 1.57</title></circle>
<circle cx="642" cy="82.9" r="4"><title>Vue · Detail cycle 1.02</title></circle>
<path class="lead" d="M646 82.9 L672 119.1"/>
<text class="name" x="676" y="122.6">Vue <tspan class="val">1.27</tspan></text>
</g>
<g class="s c-solid2 preview">
<path class="l" d="M40 328.6 L126 240.0 L212 168.6 L298 28.6 L384 117.1 L470 271.4 L556 57.1 L642 88.6"/>
<path class="hit" d="M40 328.6 L126 240.0 L212 168.6 L298 28.6 L384 117.1 L470 271.4 L556 57.1 L642 88.6"><title>Solid 2 (preview) · overall slowdown 1.25</title></path>
<circle cx="40" cy="328.6" r="4"><title>Solid 2 · Load 1.88</title></circle>
<circle cx="126" cy="240.0" r="4"><title>Solid 2 · Filter 1.57</title></circle>
<circle cx="212" cy="168.6" r="4"><title>Solid 2 · Clear 1.32</title></circle>
<circle cx="298" cy="28.6" r="4"><title>Solid 2 · Expand 0.83</title></circle>
<text class="pt" x="308" y="22.6">0.83</text>
<circle cx="384" cy="117.1" r="4"><title>Solid 2 · To detail 1.14</title></circle>
<circle cx="470" cy="271.4" r="4"><title>Solid 2 · Back 1.68</title></circle>
<circle cx="556" cy="57.1" r="4"><title>Solid 2 · Page 0.93</title></circle>
<text class="pt" x="566" y="51.1">0.93</text>
<circle cx="642" cy="88.6" r="4"><title>Solid 2 · Detail cycle 1.04</title></circle>
<path class="lead" d="M646 88.6 L672 133.1"/>
<text class="name" x="676" y="136.6">Solid 2* <tspan class="val">1.25</tspan></text>
</g>
<g class="s c-react">
<path class="l" d="M40 125.7 L126 122.9 L212 77.1 L298 180.0 L384 88.6 L470 80.0 L556 151.4 L642 228.6"/>
<path class="hit" d="M40 125.7 L126 122.9 L212 77.1 L298 180.0 L384 88.6 L470 80.0 L556 151.4 L642 228.6"><title>React · overall slowdown 1.18</title></path>
<circle cx="40" cy="125.7" r="4"><title>React · Load 1.17</title></circle>
<circle cx="126" cy="122.9" r="4"><title>React · Filter 1.16</title></circle>
<circle cx="212" cy="77.1" r="4"><title>React · Clear 1.00</title></circle>
<circle cx="298" cy="180.0" r="4"><title>React · Expand 1.36</title></circle>
<circle cx="384" cy="88.6" r="4"><title>React · To detail 1.04</title></circle>
<circle cx="470" cy="80.0" r="4"><title>React · Back 1.01</title></circle>
<circle cx="556" cy="151.4" r="4"><title>React · Page 1.26</title></circle>
<circle cx="642" cy="228.6" r="4"><title>React · Detail cycle 1.53</title></circle>
<path class="lead" d="M646 228.6 L672 228.6"/>
<text class="name" x="676" y="232.1">React <tspan class="val">1.18</tspan></text>
</g>
<g class="s c-preact">
<path class="l" d="M40 77.1 L126 117.1 L212 140.0 L298 168.6 L384 97.1 L470 77.1 L556 182.9 L642 80.0"/>
<path class="hit" d="M40 77.1 L126 117.1 L212 140.0 L298 168.6 L384 97.1 L470 77.1 L556 182.9 L642 80.0"><title>Preact · overall slowdown 1.13</title></path>
<circle cx="40" cy="77.1" r="4"><title>Preact · Load 1.00</title></circle>
<circle cx="126" cy="117.1" r="4"><title>Preact · Filter 1.14</title></circle>
<circle cx="212" cy="140.0" r="4"><title>Preact · Clear 1.22</title></circle>
<circle cx="298" cy="168.6" r="4"><title>Preact · Expand 1.32</title></circle>
<circle cx="384" cy="97.1" r="4"><title>Preact · To detail 1.07</title></circle>
<circle cx="470" cy="77.1" r="4"><title>Preact · Back 1.00</title></circle>
<circle cx="556" cy="182.9" r="4"><title>Preact · Page 1.37</title></circle>
<circle cx="642" cy="80.0" r="4"><title>Preact · Detail cycle 1.01</title></circle>
<path class="lead" d="M646 80.0 L672 91.1"/>
<text class="name" x="676" y="94.6">Preact <tspan class="val">1.13</tspan></text>
</g>
<g class="s c-svelte">
<path class="l" d="M40 225.7 L126 77.1 L212 88.6 L298 77.1 L384 88.6 L470 157.1 L556 125.7 L642 91.4"/>
<path class="hit" d="M40 225.7 L126 77.1 L212 88.6 L298 77.1 L384 88.6 L470 157.1 L556 125.7 L642 91.4"><title>Svelte · overall slowdown 1.13</title></path>
<circle cx="40" cy="225.7" r="4"><title>Svelte · Load 1.52</title></circle>
<circle cx="126" cy="77.1" r="4"><title>Svelte · Filter 1.00</title></circle>
<circle cx="212" cy="88.6" r="4"><title>Svelte · Clear 1.04</title></circle>
<circle cx="298" cy="77.1" r="4"><title>Svelte · Expand 1.00</title></circle>
<circle cx="384" cy="88.6" r="4"><title>Svelte · To detail 1.04</title></circle>
<circle cx="470" cy="157.1" r="4"><title>Svelte · Back 1.28</title></circle>
<circle cx="556" cy="125.7" r="4"><title>Svelte · Page 1.17</title></circle>
<circle cx="642" cy="91.4" r="4"><title>Svelte · Detail cycle 1.05</title></circle>
<path class="lead" d="M646 91.4 L672 147.1"/>
<text class="name" x="676" y="150.6">Svelte <tspan class="val">1.13</tspan></text>
</g>
</svg>
<figcaption>One line per framework across the eight scenarios. 1.00 is the fastest ranked framework in that scenario and up is faster, so a line's dips are its weak scenarios. Dashed lines are the two unranked previews, scored against the same baselines, which is how Solid 2 lands above the 1.00 line in expand (0.83) and pagination (0.93): a preview can beat the ranked field without setting its baselines. The label gives each framework's overall slowdown, the geometric mean of its eight ratios. Hovering a line isolates it; exact numbers are in the table below. Medians of five measured rounds on one machine against localhost; see Methodology.</figcaption>
</figure>
<!-- chartblock:ratios:end -->
<style>
.fwchart-fig { margin: 1.5rem 0; overflow-x: auto; --c-bg: var(--bg, Canvas); --c-fg: var(--fg, CanvasText); --c-muted: var(--muted, GrayText); --c-border: var(--border, GrayText); --c-border-soft: var(--border-soft, rgba(128, 128, 128, 0.3)); }
.fwchart-fig svg { display: block; min-width: 680px; width: 100%; height: auto; }
.fwchart-fig figcaption { font-size: 0.85em; color: var(--c-muted); margin-top: 0.6rem; line-height: 1.5; }
.fwchart { --s1: #2a78d6; --s2: #eb6834; --s3: #1baf7a; --s4: #eda100; --s5: #e87ba4; --s6: #008300; --s7: #6250d6; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .fwchart { --s1: #3987e5; --s2: #d95926; --s3: #199e70; --s4: #c98500; --s5: #d55181; --s6: #008300; --s7: #9085e9; }
}
:root[data-theme="dark"] .fwchart { --s1: #3987e5; --s2: #d95926; --s3: #199e70; --s4: #c98500; --s5: #d55181; --s6: #008300; --s7: #9085e9; }
.fwchart text { font-family: inherit; fill: var(--c-muted); }
.fwchart .axis line { stroke: var(--c-border-soft); }
.fwchart .axis .floor, .fwchart .axis .base { stroke: var(--c-border); }
.fwchart .s { transition: opacity 0.15s ease; }
.fwchart .s path.l { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; }
.fwchart .s path.hit { fill: none; stroke: transparent; stroke-width: 16; pointer-events: stroke; }
.fwchart .s circle { fill: var(--c-bg); stroke: currentColor; stroke-width: 2; }
.fwchart .s .lead { fill: none; stroke: currentColor; stroke-width: 1.25; }
.fwchart .s .name { fill: var(--c-fg); font-weight: 600; font-size: 11.5px; }
.fwchart .s .val { fill: var(--c-muted); font-weight: 400; }
.fwchart .s .pt { font-size: 10.5px; }
.fwchart .preview path.l { stroke-dasharray: 7 5; }
.fwchart:has(.s:hover) .s:not(:hover) { opacity: 0.18; }
.fwchart .s:hover path.l { stroke-width: 3; }
.c-svelte { color: var(--s1); }
.c-preact { color: var(--s2); }
.c-react { color: var(--s3); }
.c-lit { color: var(--s4); }
.c-vue { color: var(--s5); }
.c-vapor { color: var(--s5); }
.c-solid { color: var(--s6); }
.c-solid2 { color: var(--s6); }
.c-angular { color: var(--s7); }
article tbody tr td.kf-fast { background: var(--accent-soft, rgba(11, 110, 79, 0.08)); }
article tbody tr td.kf-slow { background: light-dark(rgba(208, 59, 59, 0.09), rgba(230, 103, 103, 0.13)); }
article tbody tr td.kf-best { font-weight: 680; color: var(--fg-strong, inherit); }
</style>

| Framework | Overall | Load | Filter | Clear | Expand | To detail | Back | Page | Detail cycle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Svelte | 1.13 | 1.52 | 1.00 | 1.04 | 1.00 | 1.04 | 1.28 | 1.17 | 1.05 |
| Preact | 1.13 | 1.00 | 1.14 | 1.22 | 1.32 | 1.07 | 1.00 | 1.37 | 1.01 |
| React | 1.18 | 1.17 | 1.16 | 1.00 | 1.36 | 1.04 | 1.01 | 1.26 | 1.53 |
| Solid 2 *(preview)* | 1.25 | 1.88 | 1.57 | 1.32 | 0.83 | 1.14 | 1.68 | 0.93 | 1.04 |
| Lit | 1.27 | 1.24 | 1.29 | 1.17 | 1.29 | 1.10 | 1.66 | 1.50 | 1.00 |
| Vue | 1.27 | 1.32 | 1.40 | 1.42 | 1.27 | 1.00 | 1.26 | 1.57 | 1.02 |
| Solid | 1.28 | 1.51 | 1.72 | 1.45 | 1.06 | 1.05 | 1.66 | 1.00 | 1.01 |
| Vue Vapor *(preview)* | 1.36 | 1.83 | 1.41 | 1.46 | 1.23 | 1.07 | 1.50 | 1.54 | 1.05 |
| Angular | 1.43 | 2.11 | 1.23 | 1.35 | 1.35 | 1.25 | 1.85 | 1.50 | 1.08 |

*Cell tint is rank within each column: the fastest three are green and the
slowest three red, however small the margin, and the single best value in
each column is bold. Tied values share a band, so a column with a tie at a
boundary may shade more than three cells. Rows read as profiles, too: a row
with no green, like Angular's, never places top three in any scenario.*

<script>
(() => {
  const t = document.querySelector('article table');
  if (!t) return;
  const rows = [...t.tBodies[0].rows];
  const cols = rows[0].cells.length;
  for (let c = 1; c < cols; c++) {
    const s = rows.map(r => parseFloat(r.cells[c].textContent)).filter(Number.isFinite).sort((a, b) => a - b);
    const lo = s[2], hi = s[s.length - 3];
    if (!(lo < hi)) continue;
    for (const r of rows) {
      const td = r.cells[c], v = parseFloat(td.textContent);
      if (!Number.isFinite(v)) continue;
      if (v === s[0]) td.classList.add('kf-best');
      if (v <= lo) td.classList.add('kf-fast');
      else if (v >= hi) td.classList.add('kf-slow');
    }
  }
})();
</script>

Four headlines:

- **Svelte and Preact tie for the overall lead at 1.13.** Svelte gets there
  on consistency: fastest in filter and expand, nothing worse than 1.52
  anywhere. Preact gets there on the extremes: fastest load, fastest back
  navigation, and the smallest bundle in the field.
- **A port bug found while drafting this post rewrote Solid's result.** The
  first November dataset re-measured December's winner in sixth place, and
  debugging that surprise found both Solid apps recreating every cell's
  contents on every page change. Fixed and re-measured ([the corrections below](#corrections-to-the-december-results)
  tell the story), Solid wins pagination outright among the ranked field and closes
  to 1.28, within 0.01 of Lit and Vue; its remaining gaps are the
  router-heavy scenarios: filter, clear, and back.
- **The previews punch above their labels.** Solid 2's release candidate
  scores 1.25, ahead of three ranked stable releases, and posts the two
  best unranked numbers in the suite: 0.83 in expand and 0.93 in
  pagination. Vue Vapor still trails classic Vue, 1.36 to 1.27.
- **Angular is still last among the ranked frameworks**, but the story
  behind that number changed substantially since December: its worst
  December scenario collapsed from 1,634 ms to 347, and the
  [December to November comparison](#december-to-november) breaks down
  what moved.

These numbers are not drop-in comparable with December's. Several metrics
and several of the apps changed between runs, for documented reasons, and
the sections below cover exactly what moved and why. Where a December number
and a November number do measure the same thing, the
[changelog that ships with the repository](https://github.com/arobinson/FrontEndComparison/blob/main/REFRESH-CHANGELOG.md)
says so.

## Overview

### The Lineup

| Framework | Status | Backing | Version | Router |
| --- | --- | --- | --- | --- |
| Angular | ranked | Google | 22.2.4 | @angular/router 22.2.4 |
| React | ranked | Meta | 19.3.1 + Compiler 1.0.0 | react-router 8.5.1 |
| Svelte | ranked | Vercel-sponsored | 5.57.3 | SvelteKit 3.1.1 |
| SolidJS | ranked | community-led | 1.9.18 | @solidjs/router 1.0.1 |
| Lit | ranked | Google | 3.3.3 | none, single bundle |
| Vue | ranked, **new** | independent (Evan You) | 3.5.45 | vue-router 5.4.0 |
| Preact | ranked, **new** | community | 11.1.1 | preact-iso 2.12.2 |
| Vue Vapor | preview, not ranked | independent (Evan You) | Vue 3.6.0-rc.14, Vapor mode | vue-router 5.4.0 |
| Solid 2 | preview, not ranked | community-led | 2.0.0-rc.21 | @solidjs/router 2.0.0-next.44 |

Versions are resolved from the repository's lockfile, not the declared
ranges. Every app except Angular builds with the same Vite version,
8.3.5, so the bundler is held constant across the Vite-based field;
Angular builds with its own CLI, 22.2.5, which is how Angular ships in
practice. Svelte routes through SvelteKit with the static adapter, so it
ships no server. Lit's 3.3.3 resolves to lit-html 3.3.3 and lit-element
4.2.2, with @lit/task 1.0.3 handling async data.

**Why Vue now, and not in December?** Because I got it wrong. From where I
sat in 2025, Vue looked plateaued: my feeds, my professional circle, the job
postings I saw. The global usage data said otherwise the whole time. That is
a sampling-bias lesson, and I would rather state it plainly than quietly
backfill the gap: the frameworks you see are a function of where you stand.

**Preact** joins as an idiomatic Preact application, not React code aliased
through `preact/compat`. That matters for how you read the
React-versus-Preact comparison, and the methodology section explains why.

**Vue Vapor and Solid 2 are previews, not ranked.** Vapor is Vue 3.6's
compilation mode that removes the virtual DOM (Document Object Model, the
browser's live page structure), currently at RC (release candidate) stage.
Solid 2.0 is Solid's first major-version bump, also at RC with the API
frozen. Both are big enough changes that
a post ignoring them would be stale on arrival, but pre-release numbers
should not sit in a ranking. They run the identical workload and are scored
against the same baselines, so you can place them; they carry an asterisk
until they ship.

**There is still no vanilla JavaScript entry**, for the same reason as in
December: there is no canonical form. Any hand-rolled implementation
measures its author, not the platform. **Lit remains the web-standards
control**, and it is explicitly a control, not a performance floor: it
landed mid-pack, and nothing about building on web components guarantees
either end of the table.

### Try the Apps

The nine apps are embedded below, served from this site against the same
200-record API the benchmark uses. Switch frameworks with the tabs: the
demo stays on whatever page, filters, and product you were looking at,
because the list state lives in the URL and the URL carries across the
switch. That state behavior is itself one of this refresh's changes,
covered in [List State in the URL](#list-state-in-the-url).

<div class="demoembed">
<p class="demo-tabs"><button class="active" data-fw="angular">Angular</button><button data-fw="lit">Lit</button><button data-fw="preact">Preact</button><button data-fw="react">React</button><button data-fw="solid">Solid</button><button data-fw="solid-2">Solid 2*</button><button data-fw="svelte">Svelte</button><button data-fw="vue">Vue</button><button data-fw="vue-vapor">Vue Vapor*</button></p>
<iframe id="demo-frame" src="/demos/2026-11/angular/" title="Benchmark demo application" loading="lazy"></iframe>
</div>
<style>
.demoembed iframe { width: 100%; height: 620px; border: 1px solid var(--border, GrayText); border-radius: 8px; background: var(--bg, Canvas); display: block; }
.demo-tabs { display: flex; flex-wrap: wrap; gap: 0.3rem; margin: 0 0 0.5rem; }
.demo-tabs button { font: inherit; font-size: 0.82rem; padding: 0.18rem 0.7rem; border: 1px solid var(--border, GrayText); border-radius: 6px; background: none; color: var(--muted, GrayText); cursor: pointer; }
.demo-tabs button.active { background: var(--accent-soft, rgba(128, 128, 128, 0.15)); color: var(--fg, CanvasText); border-color: var(--accent, GrayText); }
@media print { .demoembed { display: none; } }
</style>
<script>
(() => {
  const frame = document.getElementById('demo-frame');
  const tabs = [...document.querySelectorAll('.demo-tabs button')];
  // The demo builds detect being iframed (an inline head script adds an
  // "embedded" class) and hide their own framework-switcher header, which
  // would duplicate the tabs above. Nothing to inject from this side.
  tabs.forEach((btn) => btn.addEventListener('click', () => {
    let rest = '';
    try {
      // Mid-load the frame is still about:blank (pathname "blank"), which
      // must not be carried into the new URL; keep only a real demo path.
      const loc = frame.contentWindow.location;
      if (/^\/demos\/2026-11\//.test(loc.pathname)) {
        rest = (loc.pathname + loc.search).replace(/^\/demos\/2026-11\/[^/]+/, '');
        if (rest && rest.charAt(0) !== '/') rest = '';
      }
    } catch (e) { /* cross-origin or unloaded: fall back to the list */ }
    frame.src = '/demos/2026-11/' + btn.dataset.fw + (rest || '/');
    tabs.forEach((b) => b.classList.toggle('active', b === btn));
  }));
})();
</script>

### Versioned Results

Both datasets, December and November, are published with the raw per-round
data in the repository's
[performance-tests/results](https://github.com/arobinson/FrontEndComparison/tree/main/performance-tests/results)
folder, and future runs will stack alongside them. The November apps above
are hosted on this site under
[/demos/2026-11/](/demos/2026-11/angular/), versioned the same way, so a
future run's apps can sit next to them. Version-over-version deltas on a
constant workload are data almost nobody collects; that longitudinal record
is half the reason this benchmark exists.

## What Changed Since December

A rerun is only worth publishing if it is honest about what moved and why.
The blog's rule is measured, not eyeballed, and that has to apply to my own
December numbers hardest of all. Three kinds of things changed: the harness,
the application ports, and the behavior of the application itself. The
[full changelog](https://github.com/arobinson/FrontEndComparison/blob/main/REFRESH-CHANGELOG.md)
ships with the repository; these are the entries that move numbers.

### Corrections to the December Results

Some of these corrections favored a framework and some hurt one. That split
is the best evidence I can offer that they are corrections rather than
thumb-on-scale adjustments.

- **Bundle sizes were double-counted** in December, roughly 2x for every
  framework. November measures gzip of JavaScript plus CSS, per route and
  per whole build.
- **The December load metric stopped the clock at network idle**, before
  Angular's first render finished. The load metric is now `time_to_table`:
  the time until the table is on screen.
- **Total Blocking Time (TBT) always read zero** in December, an observer
  bug, fixed in the harness.
- **Angular's port deviated from the shared spec in ways that flattered
  it**: a quadratic content-query read in the cell loop (about 958 ms of
  query collection per page change, fixed to 16), plain text where every
  other app rendered a star-rating component, and no per-cell component at
  all, roughly 2,650 fewer instances per page than everyone else. All
  aligned. Note the direction: fixing these gave November's Angular *more*
  work to do, yet its back-to-list median still fell from 1,634 ms to 347.
- **Svelte and Lit drifted in the other direction**: filters applied per
  keystroke instead of on commit, Svelte unmounted the whole table on an
  empty match and defeated its own memoization with a `$derived` misuse,
  and Lit filtered three times per render and double-fetched the detail
  page. Those inflated their December numbers. All fixed.
- **Solid had drift of its own**: keystroke filtering, a doubled request on
  page-size change, a throwing error state. Its December filter scenarios
  measured a different workload. Fixed.
- **Both Solid apps recreated every cell's contents on each page change.**
  Found after this post's first draft: the first November dataset had
  Solid last in pagination, which contradicted everything fine-grained
  reactivity is good at, and tracing that surprise found the shared
  DataTable's render-prop cell API colliding with Solid's reactivity:
  roughly 2,650 cell subtrees rebuilt per page change, about three
  quarters of Solid's pagination time, invisible to the parity verifier
  because recreated cells produce identical HTML. Fixed, re-measured, and
  the verifier now asserts cell identity across a page change in all nine
  apps. A real business application would ensure those components are
  reused, which is the behavior this benchmark models.
- **React and Preact had smaller versions of the same disease**: extra
  render passes on filter reset, an impure state updater, about 150
  missing component instances. Aligned.

The pattern worth naming: every app had drifted somewhere, and none of it
was visible until this refresh built a parity verifier that diffs the
rendered HTML and the network log across all nine apps at every step. It
now runs as part of the harness, which is the strongest guarantee I can
offer that nine apps are doing the same work.

### List State in the URL

The biggest deliberate behavior change. December's apps forgot everything:
Back landed on page 1 with no filters, and a reload lost the rest. No
decent business application behaves that way, so all nine apps changed
together: page, page size, and filters now live in the URL, as in
`/list?page=3&pageSize=25&grade=A,B`, list navigations replace the history
entry instead of stacking one per click, expanded rows are remembered per
page, and **Back to List** is a real history traversal via the Navigation
API.

Users get a list that remembers where they were. The benchmark gets
different numbers, because five scenarios changed meaning:

- **Filter application** and **clear filters** are now URL navigations, not
  pure in-place state changes.
- **Expand/collapse** state lifted up to the list page, which means React
  and Preact re-render the table on a toggle.
- **Navigate back** is a history traversal instead of a fresh navigation.
- **Pagination** is a router navigation per page change.

Every app pays these costs identically, so the comparison stays fair, but
these five scenarios are not December-comparable; the per-scenario notes
repeat this where it applies.

### Other Shared Changes

- **Rows are reused by position (index), in all nine apps.** Pagination
  replaces every record, so keyed rows would unmount and remount all 50 rows
  per page change while indexed rows update them in place. A smoke test in
  React measured keyed at 230 to 245 ms per page change against roughly
  218 ms indexed. The design constraint that follows: per-row state
  belongs to the record, not the row position; two bugs of that shape were
  found and fixed. The full nine-framework keyed-versus-indexed comparison
  is a bigger experiment than this post attempts.
- **Every app got a page-scoped filter store** in its framework's documented
  shared-state idiom, replacing an effect-based reset pattern that every
  framework's documentation discourages.
- **An effects sweep**: no effect in any app derives, copies, or resets
  state. Angular went from 8 effects to 0.
- **Route-level code splitting** added where each framework's documentation
  recommends it, and **every prefetch and preload heuristic disabled**
  everywhere, so a navigation measures the navigation.
- **The multi-select dropdown is a native popover** in all nine apps, which
  deleted every hand-rolled document-click listener. In Angular this was
  also a performance fix: the old host listener made every click anywhere
  re-check all 2,650 cell bindings.
- **Component parity aligned upward.** This benchmark exists to exercise a
  large number of components, so parity fixes add components to the app that
  was missing them, never remove them. Every app now renders the same
  canonical tree: about 4,100 component instances per 50-row list page.

### December to November

The whole premise of versioned results is version-over-version data, so here
is the direct comparison for the five frameworks December measured, with the
warning label up front: no cell is apples to apples. Between runs the
frameworks updated, the ports were corrected in both directions, and several
workloads changed for documented reasons. The colors say what moved; the
sections above say why.

<table>
<thead><tr><th>December → November (ms)</th><th>Angular</th><th>React</th><th>Svelte</th><th>Solid</th><th>Lit</th></tr></thead>
<tbody>
<tr><td>Filter</td><td class="kf-slow">112 → 123</td><td class="kf-slow">92 → 116</td><td class="kf-fast">122 → 99</td><td class="kf-slow">78 → 171</td><td>131 → 129</td></tr>
<tr><td>Clear filters</td><td class="kf-fast">677 → 362</td><td class="kf-fast">355 → 268</td><td class="kf-fast">442 → 279</td><td class="kf-slow">208 → 388</td><td class="kf-fast">460 → 314</td></tr>
<tr><td>To detail</td><td class="kf-slow">190 → 227</td><td class="kf-slow">171 → 189</td><td>187 → 189</td><td class="kf-slow">170 → 192</td><td class="kf-slow">170 → 201</td></tr>
<tr><td>Back to list</td><td class="kf-fast">1,634 → 347</td><td>197 → 189</td><td class="kf-fast">740 → 240</td><td class="kf-slow">281 → 313</td><td class="kf-fast">339 → 312</td></tr>
<tr><td>Page transition</td><td class="kf-slow">333 → 353</td><td>301 → 298</td><td class="kf-fast">307 → 277</td><td class="kf-fast">277 → 236</td><td>360 → 353</td></tr>
<tr><td>Detail next/prev</td><td>17 → 20</td><td>12 → 16</td><td>13 → 19</td><td>10 → 11</td><td>15 → 13</td></tr>
</tbody>
</table>

*Green: faster than December by more than 5%. Red: slower by more than 5%.
Within 5% stays plain. The December value is each scenario's published
December number; pagination compares December's average transition against
November's first transition, the closest published pair.*

Read it with these in hand:

- **To detail drifted up for everyone** because navigation now fetches a
  route chunk on click: this refresh added route-level code splitting with
  all prefetching disabled, so the chunk cost is inside the number.
- **Solid's red column is mostly correction, not regression**: its December
  filter and clear wins were measured on a drifted port that filtered on
  every keystroke, and its December navigation numbers had router
  preloading on. The corrected, heavier November workload is the honest
  baseline its next run will be judged against.
- **Detail next/prev differences are single-digit milliseconds**, frame
  noise at this resolution, so that row carries no color.
- **Left out because the metric itself changed**: initial load (First
  Contentful Paint then, time to table now), expand (one toggle then, a
  20-cycle total now), the detail cycle's direct load (a two-navigation
  total then, a deep-link load now), and bundles (December's were
  double-counted).

## Methodology

### Environment and Protocol

- **Machine**: the same 2018 MacBook Pro (Intel Core i7-8850H, 12 threads)
  as December
- **Browser**: Chromium 156.0.8078.4, driven by the harness; Node 24.22.2
- **Quiet lab**: antivirus and Spotlight indexing off, other applications
  closed, and an idle-CPU gate that refuses to record a round unless
  background CPU load is at or below 25%; every
  recorded round passed, measuring 1 to 23% busy
- **Protocol**: 1 warm-up plus 5 measured rounds per scenario, framework
  order shuffled every round, a fresh browser context per run
- **Reported**: medians. With 5 measured rounds, trimming extremes would
  cut too deep into the dataset; the raw per-round files are published, so
  anyone who wants spreads can compute them.
- **Network**: localhost. Near-zero latency flatters every framework
  equally, but real-network numbers would differ.

Two harness incidents from this run, disclosed because a benchmark that
never catches its own bugs is not looking:

- The first warm-browser pass of the night ran the initial-load scenario 20
  to 45% slow and noisy for every framework; the cold pass immediately after
  was tight. The scenario was re-run, the re-run is tight (coefficient of
  variation at or below 2%, except Solid at 5%) and agrees with the cold
  pass, and the re-run is what is reported.
- The detail-cycle harness matched the `←` character as well as the button
  word, so in 8 of 9 apps it clicked Back to List instead of Previous.
  Fixed, scenario re-run; no earlier dataset was affected.

The published table merges three passes, with per-column provenance in the
data file: the November 15 full run, a November 19 re-run of the two Solid
apps after the cell-reuse correction, and a November 19 run of the
redesigned expand scenario for all nine. The merge is justified by
reproduction: night two reproduced the untouched apps' night-one medians
(Preact's pagination was 323 ms both nights). One protocol lesson: cloud
backup software has to be paused, not just idle.

### Each Framework at Its Best

The standing rule for every app: what a good engineer using the framework's
current best practices would ship. Same rendered HTML and CSS, same API
request sequence, idiomatic code per the framework's own documentation,
recommended patterns over clever ones. Concretely, in this run:

<details>
<summary><strong>Angular</strong>: v22 zoneless defaults, signals end to end</summary>

Version 22 is zoneless with OnPush change detection by default, so the app
no longer restates either. Signal-based resources; the route parameter
arrives as a signal input via `withComponentInputBinding()`; `linkedSignal`
and `computed` where effects used to be; lazy routes; production AOT
(ahead-of-time) compilation.

</details>
<details>
<summary><strong>React</strong>: 19 with Compiler 1.0, zero hand memoization</summary>

All 26 components and hooks compile with no bail-outs, and the app contains
no `memo`, `useMemo`, or `useCallback` at all: memoization is the
compiler's job now, so the numbers measure the compiler's memoization.
Routes split with `lazy` plus `Suspense`.

</details>
<details>
<summary><strong>Preact</strong>: idiomatic Preact, not a React alias</summary>

preact-iso routing and lazy routes. Preact keeps its manual `memo` and
hooks: the React Compiler has only release-note-level support in Preact,
not established practice, so React-versus-Preact here is each at its best,
not a pure renderer swap.

</details>
<details>
<summary><strong>Vue</strong>: 3.5, lazy routes, no Options API in the bundle</summary>

Lazy routes per the router documentation's strong recommendation, Options
API code dropped from the bundle.

</details>
<details>
<summary><strong>Svelte</strong>: runes throughout, SvelteKit with preloading off</summary>

`$state.raw` for fetched data per the documentation, no state written in
effects, page changes driven by event handlers. SvelteKit is the one
routing exception, as in December, with all of its preloading turned off
for parity.

</details>
<details>
<summary><strong>Solid</strong>: <code>createAsync</code>, transitions, preloading off</summary>

Data via `createAsync`, the router's recommended primitive; pending states
via `useTransition` and `Suspense`; router preloading off.

</details>
<details>
<summary><strong>Lit</strong>: <code>@lit/task</code> data loading, hand-rolled router</summary>

Data loading via `@lit/task` (stable since Lit 3), which also fixed the
double fetch; derived rows computed once per update in `willUpdate()`. Lit
has no official stable router, so the app uses a hand-rolled one.

</details>
<details>
<summary><strong>Vue Vapor</strong>: one build flag, same source as Vue</summary>

The Vapor app's source is byte-identical to the Vue app except `main.ts`,
which is the point: only the renderer changed. There is no Vapor-native
router yet, so RouterView and RouterLink (about 50 instances per list
page) run as virtual-DOM components through the interop layer; these
numbers understate a pure Vapor app.

</details>
<details>
<summary><strong>Solid 2</strong>: rc.21 pinned, async memos, zero effects</summary>

Async memos instead of `createAsync`, `<Loading>` and `isPending()`
instead of Suspense and transitions, zero effects.

</details>

**If you see a mis-optimization, send a pull request.** The repository is
public, each app is small, and harness reruns are cheap. This refresh is
partly the product of taking my own code review seriously; I will take yours
just as seriously, and corrections will be published under the same
versioning as everything else.

## Results

<!-- chartblock:styles:start -->
<style>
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
</style>
<!-- chartblock:styles:end -->

All times are medians in milliseconds (ms). Preview entries carry an
asterisk.

One pattern runs through the charts below, and the corrections are what
made it legible: a construction-versus-update trade.

| The trade | Fine-grained (Solid 2, Svelte, Solid) | Virtual DOM (React, Preact, Vue) |
| --- | --- | --- |
| Fast at | Updates: the top three places in both expand and pagination. | Creation: React posts the best clear-filters time, where 39 rows come into being. |
| Slow at | Creation: every component builds its slice of the reactive graph. Shows in load, filter, and back. | Updates: a change re-renders table-wide. Shows in expand, where React's total is the slowest. |

Neither end of the trade is free; the workload decides which bill you pay.
Here is the whole field on that trade, one dot per framework:

<!-- chartblock:trade:start -->
<figure class="fwchart-fig">
<svg class="scvz scvz-svg" viewBox="0 0 720 442" role="img" aria-label="The construction-versus-update trade: one dot per framework, creation slowdown horizontal, update slowdown vertical, faster toward the top right">
<line class="gl base" x1="581.0" y1="26" x2="581.0" y2="384"/>
<text class="ax" x="581.0" y="400" text-anchor="middle">1.0</text>
<line class="gl base" x1="70" y1="152.7" x2="640" y2="152.7"/>
<text class="ax" x="62" y="156.2" text-anchor="end">1.0</text>
<line class="gl" x1="384.5" y1="26" x2="384.5" y2="384"/>
<text class="ax" x="384.5" y="400" text-anchor="middle">1.2</text>
<line class="gl" x1="70" y1="262.8" x2="640" y2="262.8"/>
<text class="ax" x="62" y="266.3" text-anchor="end">1.2</text>
<line class="gl" x1="187.9" y1="26" x2="187.9" y2="384"/>
<text class="ax" x="187.9" y="400" text-anchor="middle">1.4</text>
<line class="gl" x1="70" y1="373.0" x2="640" y2="373.0"/>
<text class="ax" x="62" y="376.5" text-anchor="end">1.4</text>
<text class="ax" x="70" y="14">▲ faster updates · Updates (expand slowdown)</text>
<text class="ax" x="640" y="418" text-anchor="end">Creation (clear-filters slowdown) · faster →</text>
<g class="c-angular">
<circle class="dot" cx="237.1" cy="345.4" r="7"><title>Angular · clear 1.35, expand 1.35</title></circle>
<text class="nm" x="249.1" y="349.4" text-anchor="start">Angular</text>
</g>
<g class="c-lit">
<circle class="dot" cx="414.0" cy="312.4" r="7"><title>Lit · clear 1.17, expand 1.29</title></circle>
<text class="nm" x="426.0" y="316.4" text-anchor="start">Lit</text>
</g>
<g class="c-preact">
<circle class="dot" cx="364.8" cy="328.9" r="7"><title>Preact · clear 1.22, expand 1.32</title></circle>
<text class="nm" x="376.8" y="332.9" text-anchor="start">Preact</text>
</g>
<g class="c-react">
<circle class="dot" cx="581.0" cy="351.0" r="7"><title>React · clear 1.00, expand 1.36</title></circle>
<text class="nm" x="569.0" y="355.0" text-anchor="end">React</text>
</g>
<g class="c-solid">
<circle class="dot" cx="138.8" cy="185.7" r="7"><title>Solid · clear 1.45, expand 1.06</title></circle>
<text class="nm" x="150.8" y="189.7" text-anchor="start">Solid</text>
</g>
<g class="c-solid2 preview">
<circle class="dot" cx="266.6" cy="59.0" r="7"><title>Solid 2 (preview) · clear 1.32, expand 0.83</title></circle>
<text class="nm" x="278.6" y="63.0" text-anchor="start">Solid 2*</text>
</g>
<g class="c-svelte">
<circle class="dot" cx="541.7" cy="152.7" r="7"><title>Svelte · clear 1.04, expand 1.00</title></circle>
<text class="nm" x="553.7" y="156.7" text-anchor="start">Svelte</text>
</g>
<g class="c-vue">
<circle class="dot" cx="168.3" cy="301.4" r="7"><title>Vue · clear 1.42, expand 1.27</title></circle>
<text class="nm" x="180.3" y="305.4" text-anchor="start">Vue</text>
</g>
<g class="c-vapor preview">
<circle class="dot" cx="129.0" cy="279.4" r="7"><title>Vue Vapor (preview) · clear 1.46, expand 1.23</title></circle>
<text class="nm" x="117.0" y="283.4" text-anchor="end">Vue Vapor*</text>
</g>
</svg>
<figcaption>One dot per framework, placed by two columns from the table above: clear-filters slowdown (creation) runs horizontally and expand slowdown (updates) vertically, with faster toward the top right. No derived scores; each dot is published row data. Svelte sitting alone near the fast-fast corner is the overall leaderboard, explained. Dashed dots are the unranked previews.</figcaption>
</figure>
<!-- chartblock:trade:end -->

### Initial Page Load

Time from navigation until the data table is on screen (`time_to_table`),
measured warm (browser already running) and cold (browser relaunched per
run).

**Why this test:** it prices arrival: parse and execute the bundle, boot
the framework, then construct the roughly 4,100-component list for the
first time. Startup design and payload dominate, and nothing is warm but
the server.

<!-- chartblock:load:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-load" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-load" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><p class="scvz-legend"><span class="scvz-key"><span class="scvz-swatch"></span>Warm</span> <span class="scvz-key"><span class="scvz-swatch dim"></span>Cold browser</span></p><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Initial page load, time to table (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">100</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">200</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">300</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">400</text><g class="c-angular"><rect class="bar" x="53.9" y="58.0" width="26" height="168.0" rx="2"><title>Angular · Warm 320 ms</title></rect><text class="vl" x="66.9" y="54.0" text-anchor="middle">320</text><rect class="bar" x="81.9" y="53.8" width="26" height="172.2" rx="2" style="fill-opacity:0.45"><title>Angular · Cold browser 328 ms</title></rect><text class="vl" x="94.9" y="49.8" text-anchor="middle">328</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="123.7" y="127.3" width="26" height="98.7" rx="2"><title>Lit · Warm 188 ms</title></rect><text class="vl" x="136.7" y="123.3" text-anchor="middle">188</text><rect class="bar" x="151.7" y="126.8" width="26" height="99.2" rx="2" style="fill-opacity:0.45"><title>Lit · Cold browser 189 ms</title></rect><text class="vl" x="164.7" y="122.8" text-anchor="middle">189</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="193.4" y="146.2" width="26" height="79.8" rx="2"><title>Preact · Warm 152 ms</title></rect><text class="vl" x="206.4" y="142.2" text-anchor="middle">152</text><rect class="bar" x="221.4" y="144.1" width="26" height="81.9" rx="2" style="fill-opacity:0.45"><title>Preact · Cold browser 156 ms</title></rect><text class="vl" x="234.4" y="140.1" text-anchor="middle">156</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="263.2" y="133.1" width="26" height="92.9" rx="2"><title>React · Warm 177 ms</title></rect><text class="vl" x="276.2" y="129.1" text-anchor="middle">177</text><rect class="bar" x="291.2" y="131.5" width="26" height="94.5" rx="2" style="fill-opacity:0.45"><title>React · Cold browser 180 ms</title></rect><text class="vl" x="304.2" y="127.5" text-anchor="middle">180</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="333.0" y="106.3" width="26" height="119.7" rx="2"><title>Solid · Warm 228 ms</title></rect><text class="vl" x="346.0" y="102.3" text-anchor="middle">228</text><rect class="bar" x="361.0" y="105.8" width="26" height="120.2" rx="2" style="fill-opacity:0.45"><title>Solid · Cold browser 229 ms</title></rect><text class="vl" x="374.0" y="101.8" text-anchor="middle">229</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="402.8" y="76.4" width="26" height="149.6" rx="2"><title>Solid 2 (preview) · Warm 285 ms</title></rect><text class="vl" x="415.8" y="72.4" text-anchor="middle">285</text><rect class="bar" x="430.8" y="78.5" width="26" height="147.5" rx="2" style="fill-opacity:0.45"><title>Solid 2 (preview) · Cold browser 281 ms</title></rect><text class="vl" x="443.8" y="74.5" text-anchor="middle">281</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="472.6" y="105.3" width="26" height="120.7" rx="2"><title>Svelte · Warm 230 ms</title></rect><text class="vl" x="485.6" y="101.3" text-anchor="middle">230</text><rect class="bar" x="500.6" y="95.3" width="26" height="130.7" rx="2" style="fill-opacity:0.45"><title>Svelte · Cold browser 249 ms</title></rect><text class="vl" x="513.6" y="91.3" text-anchor="middle">249</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="542.3" y="120.5" width="26" height="105.5" rx="2"><title>Vue · Warm 201 ms</title></rect><text class="vl" x="555.3" y="116.5" text-anchor="middle">201</text><rect class="bar" x="570.3" y="117.3" width="26" height="108.7" rx="2" style="fill-opacity:0.45"><title>Vue · Cold browser 207 ms</title></rect><text class="vl" x="583.3" y="113.3" text-anchor="middle">207</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="612.1" y="80.6" width="26" height="145.4" rx="2"><title>Vue Vapor (preview) · Warm 277 ms</title></rect><text class="vl" x="625.1" y="76.6" text-anchor="middle">277</text><rect class="bar" x="640.1" y="77.4" width="26" height="148.6" rx="2" style="fill-opacity:0.45"><title>Vue Vapor (preview) · Cold browser 283 ms</title></rect><text class="vl" x="653.1" y="73.4" text-anchor="middle">283</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>Warm (ms)</th><th>Cold browser (ms)</th></tr></thead><tbody><tr><td>Angular</td><td>320</td><td>328</td></tr><tr><td>Lit</td><td>188</td><td>189</td></tr><tr><td>Preact</td><td><strong>152</strong></td><td><strong>156</strong></td></tr><tr><td>React</td><td>177</td><td>180</td></tr><tr><td>Solid</td><td>228</td><td>229</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td>285</td><td>281</td></tr><tr><td>Svelte</td><td>230</td><td>249</td></tr><tr><td>Vue</td><td>201</td><td>207</td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>277</td><td>283</td></tr></tbody></table></div>
</div>
<!-- chartblock:load:end -->

Preact's small runtime earns its keep exactly where you would expect. The
warm and cold columns agree closely for everyone, which is itself a useful
result: on this application, parsing and bootstrapping dominate load time,
not browser cache state. Angular's 2.11 ratio is the largest
single-scenario gap any ranked framework posts, and that is after the
metric correction above; December's load metric had been stopping the clock
early in Angular's favor.

### Filter Application

Apply a text filter that reduces 50 rows to 11.

**Why this test:** eleven rows of components update in place, but the
other 39 rows' components must be destroyed: state disposed, listeners
removed, subtrees unmounted. Destruction is work too, and frameworks
differ at it.

<!-- chartblock:filter:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-filter" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-filter" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Filter application (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">50</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">100</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">150</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">200</text><g class="c-angular"><rect class="bar" x="60.9" y="96.8" width="40" height="129.2" rx="2"><title>Angular · Filter 123 ms</title></rect><text class="vl" x="80.9" y="92.8" text-anchor="middle">123</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="130.7" y="90.5" width="40" height="135.5" rx="2"><title>Lit · Filter 129 ms</title></rect><text class="vl" x="150.7" y="86.5" text-anchor="middle">129</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="200.4" y="106.3" width="40" height="119.7" rx="2"><title>Preact · Filter 114 ms</title></rect><text class="vl" x="220.4" y="102.3" text-anchor="middle">114</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="270.2" y="104.2" width="40" height="121.8" rx="2"><title>React · Filter 116 ms</title></rect><text class="vl" x="290.2" y="100.2" text-anchor="middle">116</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="340.0" y="46.5" width="40" height="179.5" rx="2"><title>Solid · Filter 171 ms</title></rect><text class="vl" x="360.0" y="42.5" text-anchor="middle">171</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="409.8" y="62.2" width="40" height="163.8" rx="2"><title>Solid 2 (preview) · Filter 156 ms</title></rect><text class="vl" x="429.8" y="58.2" text-anchor="middle">156</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="479.6" y="122.0" width="40" height="104.0" rx="2"><title>Svelte · Filter 99 ms</title></rect><text class="vl" x="499.6" y="118.0" text-anchor="middle">99</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="549.3" y="80.1" width="40" height="145.9" rx="2"><title>Vue · Filter 139 ms</title></rect><text class="vl" x="569.3" y="76.1" text-anchor="middle">139</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="619.1" y="79.0" width="40" height="147.0" rx="2"><title>Vue Vapor (preview) · Filter 140 ms</title></rect><text class="vl" x="639.1" y="75.0" text-anchor="middle">140</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>Filter (ms)</th></tr></thead><tbody><tr><td>Angular</td><td>123</td></tr><tr><td>Lit</td><td>129</td></tr><tr><td>Preact</td><td>114</td></tr><tr><td>React</td><td>116</td></tr><tr><td>Solid</td><td>171</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td>156</td></tr><tr><td>Svelte</td><td><strong>99</strong></td></tr><tr><td>Vue</td><td>139</td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>140</td></tr></tbody></table></div>
</div>
<!-- chartblock:filter:end -->

*Changed workload: applying a filter now writes the filter into the URL and
navigates (replacing the history entry), in every app, so this scenario
includes router work that December's did not.*

Svelte's win here is also a correction story: its December filter numbers
measured a drifted port that filtered on every keystroke.

### Clear Filters

Clear all filters, restoring 11 rows back to 50.

**Why this test:** the mirror of filtering: 11 rows update and 39 rows of
components come into being at once. Bulk construction without a page load
attached, where the virtual DOM's cheap-creation side gets to show.

<!-- chartblock:clear:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-clear" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-clear" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Clear filters (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">125</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">250</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">375</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">500</text><g class="c-angular"><rect class="bar" x="60.9" y="74.0" width="40" height="152.0" rx="2"><title>Angular · Clear 362 ms</title></rect><text class="vl" x="80.9" y="70.0" text-anchor="middle">362</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="130.7" y="94.1" width="40" height="131.9" rx="2"><title>Lit · Clear 314 ms</title></rect><text class="vl" x="150.7" y="90.1" text-anchor="middle">314</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="200.4" y="88.7" width="40" height="137.3" rx="2"><title>Preact · Clear 327 ms</title></rect><text class="vl" x="220.4" y="84.7" text-anchor="middle">327</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="270.2" y="113.4" width="40" height="112.6" rx="2"><title>React · Clear 268 ms</title></rect><text class="vl" x="290.2" y="109.4" text-anchor="middle">268</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="340.0" y="63.0" width="40" height="163.0" rx="2"><title>Solid · Clear 388 ms</title></rect><text class="vl" x="360.0" y="59.0" text-anchor="middle">388</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="409.8" y="77.3" width="40" height="148.7" rx="2"><title>Solid 2 (preview) · Clear 354 ms</title></rect><text class="vl" x="429.8" y="73.3" text-anchor="middle">354</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="479.6" y="108.8" width="40" height="117.2" rx="2"><title>Svelte · Clear 279 ms</title></rect><text class="vl" x="499.6" y="104.8" text-anchor="middle">279</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="549.3" y="66.4" width="40" height="159.6" rx="2"><title>Vue · Clear 380 ms</title></rect><text class="vl" x="569.3" y="62.4" text-anchor="middle">380</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="619.1" y="61.4" width="40" height="164.6" rx="2"><title>Vue Vapor (preview) · Clear 392 ms</title></rect><text class="vl" x="639.1" y="57.4" text-anchor="middle">392</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>Clear (ms)</th></tr></thead><tbody><tr><td>Angular</td><td>362</td></tr><tr><td>Lit</td><td>314</td></tr><tr><td>Preact</td><td>327</td></tr><tr><td>React</td><td><strong>268</strong></td></tr><tr><td>Solid</td><td>388</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td>354</td></tr><tr><td>Svelte</td><td>279</td></tr><tr><td>Vue</td><td>380</td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>392</td></tr></tbody></table></div>
</div>
<!-- chartblock:clear:end -->

*Same changed workload as filter application: clearing is now a URL
navigation.*

React's win here repeats December's, on a heavier corrected workload. The
Solid numbers carry the cell-reuse correction; before it, recreating every
cell's contents on the row swap had both Solid apps last in this scenario.

### Expand/Collapse

Twenty expand/collapse cycles across twenty different truncated rows on the
50-row page, each action waiting for its own paint; the number is the
total. This scenario was redesigned for this run, and it
has a story. I almost cut it in December because single-toggle times looked
too small to mean anything. I kept it anyway; a measurement you do not
understand yet is still a measurement. Interrogating those small numbers
this month showed they were sitting below the measurement floor: a screen paints roughly every 16.7 ms, so a single
toggle lands in a frame bin (about 5, 17, or 27 ms) and the median of five
rounds can flip bins between runs without any code changing. Summing twenty
real cycles lifts the number far above that floor, and the medians are
stable again.

**Why this test:** the pure change-detection test: one boolean flips, one
cell's content changes, and nothing else on the 50-row page should do any
work. How much work happens anyway is the framework's overhead, which is
exactly what the redesign makes measurable.

<!-- chartblock:expand:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-expand" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-expand" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Expand/collapse, total of 20 cycles (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">500</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">1000</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">1500</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">2000</text><g class="c-angular"><rect class="bar" x="60.9" y="36.3" width="40" height="189.7" rx="2"><title>Angular · 20 cycles 1807 ms</title></rect><text class="vl" x="80.9" y="32.3" text-anchor="middle">1807</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="130.7" y="44.5" width="40" height="181.5" rx="2"><title>Lit · 20 cycles 1729 ms</title></rect><text class="vl" x="150.7" y="40.5" text-anchor="middle">1729</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="200.4" y="40.7" width="40" height="185.3" rx="2"><title>Preact · 20 cycles 1765 ms</title></rect><text class="vl" x="220.4" y="36.7" text-anchor="middle">1765</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="270.2" y="35.0" width="40" height="191.0" rx="2"><title>React · 20 cycles 1819 ms</title></rect><text class="vl" x="290.2" y="31.0" text-anchor="middle">1819</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="340.0" y="76.5" width="40" height="149.5" rx="2"><title>Solid · 20 cycles 1424 ms</title></rect><text class="vl" x="360.0" y="72.5" text-anchor="middle">1424</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="409.8" y="108.8" width="40" height="117.2" rx="2"><title>Solid 2 (preview) · 20 cycles 1116 ms</title></rect><text class="vl" x="429.8" y="104.8" text-anchor="middle">1116</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="479.6" y="85.4" width="40" height="140.6" rx="2"><title>Svelte · 20 cycles 1339 ms</title></rect><text class="vl" x="499.6" y="81.4" text-anchor="middle">1339</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="549.3" y="46.9" width="40" height="179.1" rx="2"><title>Vue · 20 cycles 1706 ms</title></rect><text class="vl" x="569.3" y="42.9" text-anchor="middle">1706</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="619.1" y="52.4" width="40" height="173.6" rx="2"><title>Vue Vapor (preview) · 20 cycles 1653 ms</title></rect><text class="vl" x="639.1" y="48.4" text-anchor="middle">1653</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>20 cycles (ms)</th></tr></thead><tbody><tr><td>Angular</td><td>1807</td></tr><tr><td>Lit</td><td>1729</td></tr><tr><td>Preact</td><td>1765</td></tr><tr><td>React</td><td>1819</td></tr><tr><td>Solid</td><td>1424</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td><strong>1116</strong></td></tr><tr><td>Svelte</td><td>1339</td></tr><tr><td>Vue</td><td>1706</td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>1653</td></tr></tbody></table></div>
</div>
<!-- chartblock:expand:end -->

Fine-grained updates show their shape here: Solid 2, Svelte, and Solid lead
while the virtual-DOM frameworks pay more per cycle.

*A rough per-toggle cost is the total divided by 20: React about 91 ms per
expand-plus-collapse cycle, Solid 2 about 56. December's and the first
November dataset's single-toggle numbers are not comparable to this
column.*

*Why the virtual-DOM apps pay more: expanded state lives on the list page
so it survives a detail round trip, which means React and Preact re-render
the table component on every toggle, while the Solid apps, after the
cell-reuse correction, update only the toggled cell. Svelte sits between.*

*Noise: Solid 2's rounds vary by 25% (933 to 1,794 ms), Angular's by 16%,
and Solid's by 14%, against 4 to 11% for the other six. Medians are quoted;
read those three totals no finer than about 15%.*

### Navigate to Detail

Click a product link: destroy a roughly 4,100-component list, create a
35-component detail page.

**Why this test:** it prices mass teardown plus a small build: if
destroying thousands of components were expensive anywhere, this is where
it would show.

<!-- chartblock:todetail:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-todetail" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-todetail" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Navigate to detail (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">62.5</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">125</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">187.5</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">250</text><g class="c-angular"><rect class="bar" x="60.9" y="35.3" width="40" height="190.7" rx="2"><title>Angular · To detail 227 ms</title></rect><text class="vl" x="80.9" y="31.3" text-anchor="middle">227</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="130.7" y="57.2" width="40" height="168.8" rx="2"><title>Lit · To detail 201 ms</title></rect><text class="vl" x="150.7" y="53.2" text-anchor="middle">201</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="200.4" y="63.0" width="40" height="163.0" rx="2"><title>Preact · To detail 194 ms</title></rect><text class="vl" x="220.4" y="59.0" text-anchor="middle">194</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="270.2" y="67.2" width="40" height="158.8" rx="2"><title>React · To detail 189 ms</title></rect><text class="vl" x="290.2" y="63.2" text-anchor="middle">189</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="340.0" y="64.7" width="40" height="161.3" rx="2"><title>Solid · To detail 192 ms</title></rect><text class="vl" x="360.0" y="60.7" text-anchor="middle">192</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="409.8" y="52.1" width="40" height="173.9" rx="2"><title>Solid 2 (preview) · To detail 207 ms</title></rect><text class="vl" x="429.8" y="48.1" text-anchor="middle">207</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="479.6" y="67.2" width="40" height="158.8" rx="2"><title>Svelte · To detail 189 ms</title></rect><text class="vl" x="499.6" y="63.2" text-anchor="middle">189</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="549.3" y="73.1" width="40" height="152.9" rx="2"><title>Vue · To detail 182 ms</title></rect><text class="vl" x="569.3" y="69.1" text-anchor="middle">182</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="619.1" y="63.0" width="40" height="163.0" rx="2"><title>Vue Vapor (preview) · To detail 194 ms</title></rect><text class="vl" x="639.1" y="59.0" text-anchor="middle">194</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>To detail (ms)</th></tr></thead><tbody><tr><td>Angular</td><td>227</td></tr><tr><td>Lit</td><td>201</td></tr><tr><td>Preact</td><td>194</td></tr><tr><td>React</td><td>189</td></tr><tr><td>Solid</td><td>192</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td>207</td></tr><tr><td>Svelte</td><td>189</td></tr><tr><td>Vue</td><td><strong>182</strong></td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>194</td></tr></tbody></table></div>
</div>
<!-- chartblock:todetail:end -->

The tightest spread of any scenario: 182 to 227 ms across nine
implementations. Tearing components down is cheap everywhere.

### Navigate Back to List

Return from the detail page to the list: the roughly 4,100 list components
are created again, now via a history traversal that restores page and
filters from the URL.

**Why this test:** this is the scenario closest to what a business user
does all day: return to a big list and expect it exactly where they left
it. It combines bulk component creation with state restoration, which is
why it separates the field more than most.

<!-- chartblock:back:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-back" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-back" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Navigate back to list (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">100</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">200</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">300</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">400</text><g class="c-angular"><rect class="bar" x="60.9" y="43.8" width="40" height="182.2" rx="2"><title>Angular · Back 347 ms</title></rect><text class="vl" x="80.9" y="39.8" text-anchor="middle">347</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="130.7" y="62.2" width="40" height="163.8" rx="2"><title>Lit · Back 312 ms</title></rect><text class="vl" x="150.7" y="58.2" text-anchor="middle">312</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="200.4" y="127.3" width="40" height="98.7" rx="2"><title>Preact · Back 188 ms</title></rect><text class="vl" x="220.4" y="123.3" text-anchor="middle">188</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="270.2" y="126.8" width="40" height="99.2" rx="2"><title>React · Back 189 ms</title></rect><text class="vl" x="290.2" y="122.8" text-anchor="middle">189</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="340.0" y="61.7" width="40" height="164.3" rx="2"><title>Solid · Back 313 ms</title></rect><text class="vl" x="360.0" y="57.7" text-anchor="middle">313</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="409.8" y="60.1" width="40" height="165.9" rx="2"><title>Solid 2 (preview) · Back 316 ms</title></rect><text class="vl" x="429.8" y="56.1" text-anchor="middle">316</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="479.6" y="100.0" width="40" height="126.0" rx="2"><title>Svelte · Back 240 ms</title></rect><text class="vl" x="499.6" y="96.0" text-anchor="middle">240</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="549.3" y="101.6" width="40" height="124.4" rx="2"><title>Vue · Back 237 ms</title></rect><text class="vl" x="569.3" y="97.6" text-anchor="middle">237</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="619.1" y="78.0" width="40" height="148.0" rx="2"><title>Vue Vapor (preview) · Back 282 ms</title></rect><text class="vl" x="639.1" y="74.0" text-anchor="middle">282</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>Back (ms)</th></tr></thead><tbody><tr><td>Angular</td><td>347</td></tr><tr><td>Lit</td><td>312</td></tr><tr><td>Preact</td><td><strong>188</strong></td></tr><tr><td>React</td><td>189</td></tr><tr><td>Solid</td><td>313</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td>316</td></tr><tr><td>Svelte</td><td>240</td></tr><tr><td>Vue</td><td>237</td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>282</td></tr></tbody></table></div>
</div>
<!-- chartblock:back:end -->

*Changed workload: December's Back to List was a fresh navigation to a reset
list; November's is a Navigation API history traversal to the remembered
list state.*

This was December's headline scenario, and it still separates the field
more than most: 1.85x between Angular and Preact. The absolute numbers
tell the bigger story: Angular's December median here was 1,634 ms, and
corrected and remeasured it is 347, the largest single move in the
[December to November comparison](#december-to-november).

### Pagination Cycle

Four page transitions (next, next, previous, previous); the reported number
is the first "next" transition.

**Why this test:** every visible cell receives new data while every
component is required to stay alive: change detection at table scale,
wrapped in the application's real navigation flow. The expand scenario
isolates the update; this one prices it in context.

<!-- chartblock:page:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-page" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-page" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Pagination, first next transition (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">100</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">200</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">300</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">400</text><g class="c-angular"><rect class="bar" x="60.9" y="40.7" width="40" height="185.3" rx="2"><title>Angular · First next 353 ms</title></rect><text class="vl" x="80.9" y="36.7" text-anchor="middle">353</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="130.7" y="40.7" width="40" height="185.3" rx="2"><title>Lit · First next 353 ms</title></rect><text class="vl" x="150.7" y="36.7" text-anchor="middle">353</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="200.4" y="56.4" width="40" height="169.6" rx="2"><title>Preact · First next 323 ms</title></rect><text class="vl" x="220.4" y="52.4" text-anchor="middle">323</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="270.2" y="69.6" width="40" height="156.4" rx="2"><title>React · First next 298 ms</title></rect><text class="vl" x="290.2" y="65.6" text-anchor="middle">298</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="340.0" y="102.1" width="40" height="123.9" rx="2"><title>Solid · First next 236 ms</title></rect><text class="vl" x="360.0" y="98.1" text-anchor="middle">236</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="409.8" y="111.0" width="40" height="115.0" rx="2"><title>Solid 2 (preview) · First next 219 ms</title></rect><text class="vl" x="429.8" y="107.0" text-anchor="middle">219</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="479.6" y="80.6" width="40" height="145.4" rx="2"><title>Svelte · First next 277 ms</title></rect><text class="vl" x="499.6" y="76.6" text-anchor="middle">277</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="549.3" y="31.2" width="40" height="194.8" rx="2"><title>Vue · First next 371 ms</title></rect><text class="vl" x="569.3" y="27.2" text-anchor="middle">371</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="619.1" y="35.4" width="40" height="190.6" rx="2"><title>Vue Vapor (preview) · First next 363 ms</title></rect><text class="vl" x="639.1" y="31.4" text-anchor="middle">363</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>First next (ms)</th></tr></thead><tbody><tr><td>Angular</td><td>353</td></tr><tr><td>Lit</td><td>353</td></tr><tr><td>Preact</td><td>323</td></tr><tr><td>React</td><td>298</td></tr><tr><td>Solid</td><td>236</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td><strong>219</strong></td></tr><tr><td>Svelte</td><td>277</td></tr><tr><td>Vue</td><td>371</td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>363</td></tr></tbody></table></div>
</div>
<!-- chartblock:page:end -->

The two Solid apps lead, and that is the corrected story: the first
November dataset had them last here, 411 and 440 ms, until debugging that
surprise found the cell-recreation bug described in the corrections
section. With cells reused, a bulk data swap is where fine-grained updates
show their shape. Profiling while chasing that bug also showed the router
itself is nearly free: the URL write costs under a millisecond, and every
framework reuses its route component across a page change.

*Changed workload: each page change is now a router navigation that writes
`?page=` into the URL (replacing the history entry). December's pagination
was a pure in-place re-render; that isolation job now belongs to the
redesigned expand scenario, while this column measures the realistic flow:
router, fetch, and a full-page data swap together.*

*Solid routes paging through `useTransition` and `Suspense`, its documented
async pattern. Profiling showed the transition machinery adds no meaningful
wait of its own; it batches the update into one task after the fetch.*

*React's rounds here are frame-quantized between 150 and 300 ms.*

### Detail Navigation Cycle

Load a detail page directly by its URL, then step through products with the
Previous and Next buttons. Two numbers: the direct load, and the average
in-place product change.

**Why this test:** the two numbers separate two costs on the same page:
arriving from nowhere, where a cold deep link resolves the route, fetches,
and paints, and sliding between records, where the same components stay
mounted and only the data changes under a new route parameter.

<!-- chartblock:cycle:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-cycle" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-cycle" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Detail cycle, direct load (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">375</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">750</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">1125</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">1500</text><g class="c-angular"><rect class="bar" x="60.9" y="132.5" width="40" height="93.5" rx="2"><title>Angular · Direct load 668 ms</title></rect><text class="vl" x="80.9" y="128.5" text-anchor="middle">668</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="130.7" y="139.3" width="40" height="86.7" rx="2"><title>Lit · Direct load 619 ms</title></rect><text class="vl" x="150.7" y="135.3" text-anchor="middle">619</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="200.4" y="138.8" width="40" height="87.2" rx="2"><title>Preact · Direct load 623 ms</title></rect><text class="vl" x="220.4" y="134.8" text-anchor="middle">623</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="270.2" y="93.6" width="40" height="132.4" rx="2"><title>React · Direct load 946 ms</title></rect><text class="vl" x="290.2" y="89.6" text-anchor="middle">946</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="340.0" y="138.6" width="40" height="87.4" rx="2"><title>Solid · Direct load 624 ms</title></rect><text class="vl" x="360.0" y="134.6" text-anchor="middle">624</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="409.8" y="135.8" width="40" height="90.2" rx="2"><title>Solid 2 (preview) · Direct load 644 ms</title></rect><text class="vl" x="429.8" y="131.8" text-anchor="middle">644</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="479.6" y="134.9" width="40" height="91.1" rx="2"><title>Svelte · Direct load 651 ms</title></rect><text class="vl" x="499.6" y="130.9" text-anchor="middle">651</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="549.3" y="137.4" width="40" height="88.6" rx="2"><title>Vue · Direct load 633 ms</title></rect><text class="vl" x="569.3" y="133.4" text-anchor="middle">633</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="619.1" y="135.3" width="40" height="90.7" rx="2"><title>Vue Vapor (preview) · Direct load 648 ms</title></rect><text class="vl" x="639.1" y="131.3" text-anchor="middle">648</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Detail cycle, average next/previous (ms), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">7.5</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">15</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">22.5</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">30</text><g class="c-angular"><rect class="bar" x="60.9" y="86.0" width="40" height="140.0" rx="2"><title>Angular · Avg next/prev 20 ms</title></rect><text class="vl" x="80.9" y="82.0" text-anchor="middle">20</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="130.7" y="135.0" width="40" height="91.0" rx="2"><title>Lit · Avg next/prev 13 ms</title></rect><text class="vl" x="150.7" y="131.0" text-anchor="middle">13</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="200.4" y="51.0" width="40" height="175.0" rx="2"><title>Preact · Avg next/prev 25 ms</title></rect><text class="vl" x="220.4" y="47.0" text-anchor="middle">25</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="270.2" y="114.0" width="40" height="112.0" rx="2"><title>React · Avg next/prev 16 ms</title></rect><text class="vl" x="290.2" y="110.0" text-anchor="middle">16</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="340.0" y="149.0" width="40" height="77.0" rx="2"><title>Solid · Avg next/prev 11 ms</title></rect><text class="vl" x="360.0" y="145.0" text-anchor="middle">11</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="409.8" y="128.0" width="40" height="98.0" rx="2"><title>Solid 2 (preview) · Avg next/prev 14 ms</title></rect><text class="vl" x="429.8" y="124.0" text-anchor="middle">14</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="479.6" y="93.0" width="40" height="133.0" rx="2"><title>Svelte · Avg next/prev 19 ms</title></rect><text class="vl" x="499.6" y="89.0" text-anchor="middle">19</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="549.3" y="156.0" width="40" height="70.0" rx="2"><title>Vue · Avg next/prev 10 ms</title></rect><text class="vl" x="569.3" y="152.0" text-anchor="middle">10</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="619.1" y="93.0" width="40" height="133.0" rx="2"><title>Vue Vapor (preview) · Avg next/prev 19 ms</title></rect><text class="vl" x="639.1" y="89.0" text-anchor="middle">19</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>Direct load (ms)</th><th>Avg next/prev (ms)</th></tr></thead><tbody><tr><td>Angular</td><td>668</td><td>20</td></tr><tr><td>Lit</td><td><strong>619</strong></td><td>13</td></tr><tr><td>Preact</td><td>623</td><td>25</td></tr><tr><td>React</td><td>946</td><td>16</td></tr><tr><td>Solid</td><td>624</td><td>11</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td>644</td><td>14</td></tr><tr><td>Svelte</td><td>651</td><td>19</td></tr><tr><td>Vue</td><td>633</td><td><strong>10</strong></td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>648</td><td>19</td></tr></tbody></table></div>
</div>
<!-- chartblock:cycle:end -->

The in-place navigation column is the purest update-speed measurement in
the suite, and everyone is fast: 10 to 25 ms, single-frame territory. Two
footnotes on the direct-load column, which is where the ranking ratio comes
from, and they belong side by side:

*Angular lazy-loads its routes, so a first navigation into the detail page
fetches the detail chunk before rendering. That is a route-splitting cost:
the price of a smaller, faster first page.*

*React's 946 ms is also a route-splitting cost, but a different mechanism,
and it is deliberate on React's part. React 19 delays revealing a suspended
lazy route until 300 ms after its fallback committed (the
`FALLBACK_THROTTLE_MS` constant, there to prevent fallback flicker). In-app
navigations run as transitions and never hit it, but any direct load of a
deep link (a bookmark, a shared URL, a reload) pays the reveal delay on top
of the chunk fetch: loading `/react/detail/1` directly shows the heading at
about 398 ms versus 71 to 117 ms for the other frameworks. I tested the
alternatives: wrapping the first render in `startTransition` had no effect;
React Router's data mode fixes it (133 ms). I kept the default `lazy` plus
`Suspense` setup anyway, for the same reason Angular keeps its lazy routes:
route splitting is the documented recommendation, and its costs belong in
the measurement. The nuance worth remembering: Angular's deep-link cost is
fetching a chunk; React's is a deliberate reveal delay that route splitting
triggers on a cold start.*

*One more caveat on this scenario: the direct-load measurement includes a
network-idle wait with a floor of roughly 500 ms for every framework, which
compresses the ratios. React's 946 versus Lit's 619 reads as 1.53x;
measured to the heading alone, the gap is about 5x. Ranking this scenario
on the in-place navigation column instead would reshuffle the middle of the
table, but that metric is 10 to 25 ms and frame-quantized, so a single
15 ms gap would swing the overall slowdown; the harness default stands.*

### Bundle Sizes

Gzipped JavaScript plus CSS, measured two ways: what the list route
actually loads, and the whole build. December's bundle numbers were
double-counted and measured total transfer; these are not comparable to
them.

**Why this test:** localhost hides it: bytes are the toll every real
network charges before any number above can happen, and this is the one
column where the reader's device and connection, not my machine, set the
multiplier.

<!-- chartblock:bundle:start -->
<div class="scvz">
<p class="scvz-tabs"><label><input type="radio" name="scvz-bundle" class="scvz-r" value="chart" checked> Chart</label><label><input type="radio" name="scvz-bundle" class="scvz-r" value="table"> Table</label></p>
<div class="scvz-chart"><p class="scvz-legend"><span class="scvz-key"><span class="scvz-swatch"></span>Loaded by /list</span> <span class="scvz-key"><span class="scvz-swatch dim"></span>Whole build</span></p><svg class="scvz-svg" viewBox="0 0 720 258" role="img" aria-label="Bundle size, gzip (KB), one column per framework"><line class="gl base" x1="46" y1="226.0" x2="674" y2="226.0"/><text class="ax" x="40" y="229.5" text-anchor="end">0</text><line class="gl" x1="46" y1="173.5" x2="674" y2="173.5"/><text class="ax" x="40" y="177.0" text-anchor="end">37.5</text><line class="gl" x1="46" y1="121.0" x2="674" y2="121.0"/><text class="ax" x="40" y="124.5" text-anchor="end">75</text><line class="gl" x1="46" y1="68.5" x2="674" y2="68.5"/><text class="ax" x="40" y="72.0" text-anchor="end">112.5</text><line class="gl" x1="46" y1="16.0" x2="674" y2="16.0"/><text class="ax" x="40" y="19.5" text-anchor="end">150</text><g class="c-angular"><rect class="bar" x="53.9" y="99.2" width="26" height="126.8" rx="2"><title>Angular · Loaded by /list 90.6 KB</title></rect><text class="vl" x="66.9" y="95.2" text-anchor="middle">90.6</text><rect class="bar" x="81.9" y="92.4" width="26" height="133.6" rx="2" style="fill-opacity:0.45"><title>Angular · Whole build 95.4 KB</title></rect><text class="vl" x="94.9" y="88.4" text-anchor="middle">95.4</text><text class="nm" x="80.9" y="244" text-anchor="middle">Angular</text></g><g class="c-lit"><rect class="bar" x="123.7" y="193.9" width="26" height="32.1" rx="2"><title>Lit · Loaded by /list 22.9 KB</title></rect><text class="vl" x="136.7" y="189.9" text-anchor="middle">22.9</text><rect class="bar" x="151.7" y="193.9" width="26" height="32.1" rx="2" style="fill-opacity:0.45"><title>Lit · Whole build 22.9 KB</title></rect><text class="vl" x="164.7" y="189.9" text-anchor="middle">22.9</text><text class="nm" x="150.7" y="244" text-anchor="middle">Lit</text></g><g class="c-preact"><rect class="bar" x="193.4" y="197.3" width="26" height="28.7" rx="2"><title>Preact · Loaded by /list 20.5 KB</title></rect><text class="vl" x="206.4" y="193.3" text-anchor="middle">20.5</text><rect class="bar" x="221.4" y="192.4" width="26" height="33.6" rx="2" style="fill-opacity:0.45"><title>Preact · Whole build 24 KB</title></rect><text class="vl" x="234.4" y="188.4" text-anchor="middle">24</text><text class="nm" x="220.4" y="244" text-anchor="middle">Preact</text></g><g class="c-react"><rect class="bar" x="263.2" y="92.2" width="26" height="133.8" rx="2"><title>React · Loaded by /list 95.6 KB</title></rect><text class="vl" x="276.2" y="88.2" text-anchor="middle">95.6</text><rect class="bar" x="291.2" y="83.9" width="26" height="142.1" rx="2" style="fill-opacity:0.45"><title>React · Whole build 101.5 KB</title></rect><text class="vl" x="304.2" y="79.9" text-anchor="middle">101.5</text><text class="nm" x="290.2" y="244" text-anchor="middle">React</text></g><g class="c-solid"><rect class="bar" x="333.0" y="182.5" width="26" height="43.5" rx="2"><title>Solid · Loaded by /list 31.1 KB</title></rect><text class="vl" x="346.0" y="178.5" text-anchor="middle">31.1</text><rect class="bar" x="361.0" y="176.7" width="26" height="49.3" rx="2" style="fill-opacity:0.45"><title>Solid · Whole build 35.2 KB</title></rect><text class="vl" x="374.0" y="172.7" text-anchor="middle">35.2</text><text class="nm" x="360.0" y="244" text-anchor="middle">Solid</text></g><g class="c-solid2 preview"><rect class="bar" x="402.8" y="150.5" width="26" height="75.5" rx="2"><title>Solid 2 (preview) · Loaded by /list 53.9 KB</title></rect><text class="vl" x="415.8" y="146.5" text-anchor="middle">53.9</text><rect class="bar" x="430.8" y="144.5" width="26" height="81.5" rx="2" style="fill-opacity:0.45"><title>Solid 2 (preview) · Whole build 58.2 KB</title></rect><text class="vl" x="443.8" y="140.5" text-anchor="middle">58.2</text><text class="nm" x="429.8" y="244" text-anchor="middle">Solid 2*</text></g><g class="c-svelte"><rect class="bar" x="472.6" y="155.6" width="26" height="70.4" rx="2"><title>Svelte · Loaded by /list 50.3 KB</title></rect><text class="vl" x="485.6" y="151.6" text-anchor="middle">50.3</text><rect class="bar" x="500.6" y="147.2" width="26" height="78.8" rx="2" style="fill-opacity:0.45"><title>Svelte · Whole build 56.3 KB</title></rect><text class="vl" x="513.6" y="143.2" text-anchor="middle">56.3</text><text class="nm" x="499.6" y="244" text-anchor="middle">Svelte</text></g><g class="c-vue"><rect class="bar" x="542.3" y="160.8" width="26" height="65.2" rx="2"><title>Vue · Loaded by /list 46.6 KB</title></rect><text class="vl" x="555.3" y="156.8" text-anchor="middle">46.6</text><rect class="bar" x="570.3" y="154.9" width="26" height="71.1" rx="2" style="fill-opacity:0.45"><title>Vue · Whole build 50.8 KB</title></rect><text class="vl" x="583.3" y="150.9" text-anchor="middle">50.8</text><text class="nm" x="569.3" y="244" text-anchor="middle">Vue</text></g><g class="c-vapor preview"><rect class="bar" x="612.1" y="126.7" width="26" height="99.3" rx="2"><title>Vue Vapor (preview) · Loaded by /list 70.9 KB</title></rect><text class="vl" x="625.1" y="122.7" text-anchor="middle">70.9</text><rect class="bar" x="640.1" y="120.6" width="26" height="105.4" rx="2" style="fill-opacity:0.45"><title>Vue Vapor (preview) · Whole build 75.3 KB</title></rect><text class="vl" x="653.1" y="116.6" text-anchor="middle">75.3</text><text class="nm" x="639.1" y="244" text-anchor="middle">Vue Vapor*</text></g></svg></div>
<div class="scvz-table"><table><thead><tr><th>Framework</th><th>Loaded by /list (KB)</th><th>Whole build (KB)</th></tr></thead><tbody><tr><td>Angular</td><td>90.6</td><td>95.4</td></tr><tr><td>Lit</td><td>22.9</td><td><strong>22.9</strong></td></tr><tr><td>Preact</td><td><strong>20.5</strong></td><td>24</td></tr><tr><td>React</td><td>95.6</td><td>101.5</td></tr><tr><td>Solid</td><td>31.1</td><td>35.2</td></tr><tr><td>Solid 2 <em>(preview)</em></td><td>53.9</td><td>58.2</td></tr><tr><td>Svelte</td><td>50.3</td><td>56.3</td></tr><tr><td>Vue</td><td>46.6</td><td>50.8</td></tr><tr><td>Vue Vapor <em>(preview)</em></td><td>70.9</td><td>75.3</td></tr></tbody></table></div>
</div>
<!-- chartblock:bundle:end -->

Preact delivers a 54-column, 16-component-type application in under 21 KB
of compressed code. Lit's two columns are identical because it
ships one bundle: no official router, no route splitting. React's position
deserves stating plainly: the largest bundle in the field belongs to the
framework that sits third overall, so parse weight is clearly not
destiny on a warm localhost connection; it would matter more on a slow
network. Vapor's bundle is larger than classic Vue's, which is the router
interop disclosure made visible: the virtual-DOM runtime still ships.

### Overhead per Component

Three published medians and two component counts allow one more number: an
approximate cost per component, in microseconds (µs), for construction and
for updates. This is arithmetic on the results above, not a new
measurement.

- **Construct**: the back-to-list transition rebuilds the roughly
  4,100-component list page, and the to-detail transition builds a
  35-component page over the same route-and-fetch machinery. Subtract the
  two medians and what remains is roughly the price of building the
  list's components; divide by 4,100.
- **Update**: the first pagination transition hands new data to all 2,650
  table cells; divide by 2,650. Nothing is subtracted here, so the fetch
  and the paint ride along, spread across the cells.

| Framework | Construct one component (µs) | Update one component (µs) |
| --- | --- | --- |
| Angular | 29 | 133 |
| Lit | 27 | 133 |
| Preact | below noise | 122 |
| React | below noise | 112 |
| Solid | 30 | 89 |
| Solid 2 *(preview)* | 27 | 83 |
| Svelte | 12 | 105 |
| Vue | 13 | 140 |
| Vue Vapor *(preview)* | 21 | 137 |

The reason a number this rough is worth publishing: the components are
deliberately trivial. A cell renders one value with simple formatting, so
there is almost no application work inside it, and nearly all of its cost
is framework overhead: the bookkeeping to create a component, track it,
and decide whether it changed. These microsecond figures are that overhead
made visible, and they scale. Multiply by your own screen's component
count for a first estimate of what the framework machinery alone costs
there.

- **Arithmetic, not measurement**: every input is a published median from
  the sections above plus the component counts from the application
  source; anyone can redo the division.
- **The two columns are not comparable to each other**: the construct
  column has navigation overhead subtracted and the update column does
  not. Compare frameworks within a column.
- **Below noise is a result, not a gap**: React and Preact return from the
  detail page in the same time it takes them to reach it, so the
  subtraction cannot see the cost of building 4,100 components. That is
  the virtual-DOM half of the construction-versus-update trade sharpened
  to a point: construction too cheap for this arithmetic to measure.

## Previews

**Vue Vapor** is the headline experiment of this refresh even though it is
not ranked, because it isolates a single variable: same framework, same
reactivity system, same application source, renderer swapped. The result is
not the clean "Vapor wins" story a virtual-DOM-removal project might
suggest: in this workload Vapor trails classic Vue on overall slowdown
(1.36 versus 1.27), loads slower (277 versus 201 ms), and ships a bigger
bundle, though it does edge Vue on the expand total (1,653 versus
1,706 ms). The honest qualifier is the
router interop: with no Vapor-native router yet, about 50 router components
per list page still run through the virtual-DOM interop layer, so this is a
measurement of Vapor-with-interop, not pure Vapor. When Vapor and its
router ship stable, a rematch under the same versioned workload will be
worth running.

**Solid 2** now outscores Solid 1 (1.25 versus 1.28 overall) and posts the
suite's best expand total (1,116 ms, a 0.83 ratio) and its fastest
pagination (219 ms, 0.93), ahead of every ranked framework on both. Both
Solid apps carry the cell-reuse correction, so this is a clean
generation-to-generation comparison. Load remains the trade (285 versus
228 ms), and its expand rounds are the noisiest in the suite (see that
scenario's note). For a ground-up rework of the reactive core at RC
stage, beating your own stable release is a strong interim result.

## Limitations

- **Runtime performance only**: Nothing here evaluates developer
  experience, ecosystem, hiring, or maintainability, and those usually
  matter more than single-digit-percent runtime differences.
- **One application shape**: Many components, wide tables, client-side
  routing. An application with fewer, heavier components will behave
  differently.
- **Localhost**: Near-zero network latency; real networks reorder some of
  these results, bundle size most of all.
- **Single machine**: The same 2018 MacBook Pro as December, deliberately,
  so the two runs stay comparable.
- **Five measured rounds**: Medians are reported, and the smallest
  scenarios are frame-quantized, as noted inline.
- **Previews are previews**: Vapor and Solid 2 numbers describe release
  candidates and may not describe what ships.
- **SvelteKit routing**: The Svelte app routes with SvelteKit, with every
  preload feature disabled; results may differ with another router.
- **AI-assisted development**: [Claude Code](https://claude.ai/code) helped
  build and review each implementation; every pattern follows the
  framework's own documentation, and the parity verifier checks the output.

## Conclusion

Starting a greenfield project, the default move is to pick the framework
with the most downloads or the one the team already knows. That default is
often right, for reasons this benchmark does not measure: hiring,
libraries, institutional knowledge. The [Limitations list above](#limitations) says those
usually matter more than single-digit runtime differences, and I stand by
that.

But the most-downloaded list and the measured list are not the same list.
If interaction cost on component-heavy screens is one of your criteria,
three entries earned a closer look before any default:

- **Svelte**: the overall leader at 1.13 by having no weak scenario:
  fastest ranked in filter and expand, nothing worse than 1.52 anywhere,
  the flattest line in the Key Findings chart. Consistency like that is the
  safest property to bet a greenfield project on.
- **Preact**: the same 1.13 overall with the field's smallest bundle,
  20.5 KB on the list route, and its fastest load. If your team thinks in
  React's component model, this is that model at roughly a fifth of
  React's payload, measured here as an idiomatic port rather than a compat
  shim.
- **Solid**: the strongest update path in the ranked field, first in
  pagination and within 6% of the expand lead, paid for at construction
  time. If your screens update far more often than they rebuild, as the
  business screens I work on do, the trade leans your way.

The defaults themselves land where the ranking says: React third at 1.18,
with the best creation numbers in the field and the largest bundle, so the
usual choice is defensible, just not automatic. Vue holds the middle at
1.27, with its Vapor rewrite still in preview. Angular finishes last at
1.43, the gap concentrated in arrival and list-scale work while its
small-update path stays competitive, 1.08 in the detail cycle. It is also
what I work in every day, and these findings replicate performance issues
we have experienced in our own large codebase, the ones that started this
benchmark in the first place.

Scale decides whether any of this matters. On a single click, most of
these gaps land in territory a user experiences as instant; the scenarios
closer to a second are the ones that get noticed. A business screen
multiplies the [overhead of one component](#overhead-per-component) by
thousands, and a workday multiplies every interaction by hundreds. That is
the scale this benchmark measures, and at that scale, the shortlist above
is where I would start looking.

## Resources

- **Source code**: [github.com/arobinson/FrontEndComparison](https://github.com/arobinson/FrontEndComparison)
- **December 2025 results**: [the original post](/blog/frontend-framework-comparison-2025-12/)
- **Raw data**: [performance-tests/results](https://github.com/arobinson/FrontEndComparison/tree/main/performance-tests/results)
  in the repository: every round of every scenario, December and November
  both, not only the medians this post reports.
- **Changelog**: [REFRESH-CHANGELOG.md](https://github.com/arobinson/FrontEndComparison/blob/main/REFRESH-CHANGELOG.md),
  every correction and harness change in this refresh, dated, with what it
  did to the numbers.

