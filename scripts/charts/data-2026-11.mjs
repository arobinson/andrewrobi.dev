// Chart data for the 2026-11 benchmark post. Values transcribed from the
// data of record (performance-tests/results/composite-2026-11-record.md).
// To refresh the post's charts: edit these numbers, then run
// `node scripts/charts/generate.mjs`.

// Canonical order: alphabetical. Color slots follow the framework, not rank,
// and match the Key Findings line chart. Previews render dashed.
export const FRAMEWORKS = [
  { key: "angular", name: "Angular", slot: "s7" },
  { key: "lit", name: "Lit", slot: "s4" },
  { key: "preact", name: "Preact", slot: "s2" },
  { key: "react", name: "React", slot: "s3" },
  { key: "solid", name: "Solid", slot: "s6" },
  { key: "solid2", name: "Solid 2", slot: "s6", preview: true },
  { key: "svelte", name: "Svelte", slot: "s1" },
  { key: "vue", name: "Vue", slot: "s5" },
  { key: "vapor", name: "Vue Vapor", slot: "s5", preview: true },
];

// Key Findings line chart: slowdown ratios per scenario plus the overall
// geomean, straight from the record file's composite table.
export const SCENARIOS = [
  { id: "load", label: "Load" },
  { id: "filter", label: "Filter" },
  { id: "clear", label: "Clear" },
  { id: "expand", label: "Expand" },
  { id: "todetail", label: "To detail" },
  { id: "back", label: "Back" },
  { id: "page", label: "Page" },
  { id: "cycle", label: "Detail cycle" },
];

export const RATIOS = {
  svelte: { overall: 1.13, load: 1.52, filter: 1.00, clear: 1.04, expand: 1.00, todetail: 1.04, back: 1.28, page: 1.17, cycle: 1.05 },
  preact: { overall: 1.13, load: 1.00, filter: 1.14, clear: 1.22, expand: 1.32, todetail: 1.07, back: 1.00, page: 1.37, cycle: 1.01 },
  react: { overall: 1.18, load: 1.17, filter: 1.16, clear: 1.00, expand: 1.36, todetail: 1.04, back: 1.01, page: 1.26, cycle: 1.53 },
  solid2: { overall: 1.25, load: 1.88, filter: 1.57, clear: 1.32, expand: 0.83, todetail: 1.14, back: 1.68, page: 0.93, cycle: 1.04 },
  lit: { overall: 1.27, load: 1.24, filter: 1.29, clear: 1.17, expand: 1.29, todetail: 1.10, back: 1.66, page: 1.50, cycle: 1.00 },
  vue: { overall: 1.27, load: 1.32, filter: 1.40, clear: 1.42, expand: 1.27, todetail: 1.00, back: 1.26, page: 1.57, cycle: 1.02 },
  solid: { overall: 1.28, load: 1.51, filter: 1.72, clear: 1.45, expand: 1.06, todetail: 1.05, back: 1.66, page: 1.00, cycle: 1.01 },
  vapor: { overall: 1.36, load: 1.83, filter: 1.41, clear: 1.46, expand: 1.23, todetail: 1.07, back: 1.50, page: 1.54, cycle: 1.05 },
  angular: { overall: 1.43, load: 2.11, filter: 1.23, clear: 1.35, expand: 1.35, todetail: 1.25, back: 1.85, page: 1.50, cycle: 1.08 },
};

// Trade scatter (one dot per framework): both axes are published ratio
// columns, no derived scores. label: where the name sits relative to the dot.
export const QUADRANT = {
  x: { scenario: "clear", label: "Creation (clear-filters slowdown)" },
  y: { scenario: "expand", label: "Updates (expand slowdown)" },
  labelSide: { vapor: "left", react: "left" },
};

// Each block fills one marked region in the post. A block holds one or more
// charts (each chart = one or two series over all frameworks) and one table.
export const BLOCKS = [
  {
    id: "load",
    title: "Initial page load, time to table (ms)",
    unit: "ms",
    charts: [
      {
        title: "Initial page load, time to table (ms)",
        series: [
          { label: "Warm", values: { angular: 320, lit: 188, preact: 152, react: 177, solid: 228, solid2: 285, svelte: 230, vue: 201, vapor: 277 } },
          { label: "Cold browser", values: { angular: 328, lit: 189, preact: 156, react: 180, solid: 229, solid2: 281, svelte: 249, vue: 207, vapor: 283 } },
        ],
      },
    ],
  },
  {
    id: "filter",
    title: "Filter application (ms)",
    unit: "ms",
    charts: [
      {
        title: "Filter application (ms)",
        series: [
          { label: "Filter", values: { angular: 123, lit: 129, preact: 114, react: 116, solid: 171, solid2: 156, svelte: 99, vue: 139, vapor: 140 } },
        ],
      },
    ],
  },
  {
    id: "clear",
    title: "Clear filters (ms)",
    unit: "ms",
    charts: [
      {
        title: "Clear filters (ms)",
        series: [
          { label: "Clear", values: { angular: 362, lit: 314, preact: 327, react: 268, solid: 388, solid2: 354, svelte: 279, vue: 380, vapor: 392 } },
        ],
      },
    ],
  },
  {
    id: "expand",
    title: "Expand/collapse, 20 cycles total (ms)",
    unit: "ms",
    charts: [
      {
        title: "Expand/collapse, total of 20 cycles (ms)",
        series: [
          { label: "20 cycles", values: { angular: 1807, lit: 1729, preact: 1765, react: 1819, solid: 1424, solid2: 1116, svelte: 1339, vue: 1706, vapor: 1653 } },
        ],
      },
    ],
  },
  {
    id: "todetail",
    title: "Navigate to detail (ms)",
    unit: "ms",
    charts: [
      {
        title: "Navigate to detail (ms)",
        series: [
          { label: "To detail", values: { angular: 227, lit: 201, preact: 194, react: 189, solid: 192, solid2: 207, svelte: 189, vue: 182, vapor: 194 } },
        ],
      },
    ],
  },
  {
    id: "back",
    title: "Navigate back to list (ms)",
    unit: "ms",
    charts: [
      {
        title: "Navigate back to list (ms)",
        series: [
          { label: "Back", values: { angular: 347, lit: 312, preact: 188, react: 189, solid: 313, solid2: 316, svelte: 240, vue: 237, vapor: 282 } },
        ],
      },
    ],
  },
  {
    id: "page",
    title: "Pagination, first next transition (ms)",
    unit: "ms",
    charts: [
      {
        title: "Pagination, first next transition (ms)",
        series: [
          { label: "First next", values: { angular: 353, lit: 353, preact: 323, react: 298, solid: 236, solid2: 219, svelte: 277, vue: 371, vapor: 363 } },
        ],
      },
    ],
  },
  {
    id: "cycle",
    title: "Detail navigation cycle",
    unit: "ms",
    charts: [
      {
        title: "Detail cycle, direct load (ms)",
        series: [
          { label: "Direct load", values: { angular: 668, lit: 619, preact: 623, react: 946, solid: 624, solid2: 644, svelte: 651, vue: 633, vapor: 648 } },
        ],
      },
      {
        title: "Detail cycle, average next/previous (ms)",
        series: [
          { label: "Avg next/prev", values: { angular: 20, lit: 13, preact: 25, react: 16, solid: 11, solid2: 14, svelte: 19, vue: 10, vapor: 19 } },
        ],
      },
    ],
  },
  {
    id: "bundle",
    title: "Bundle size, gzip (KB)",
    unit: "KB",
    charts: [
      {
        title: "Bundle size, gzip (KB)",
        series: [
          { label: "Loaded by /list", values: { angular: 90.6, lit: 22.9, preact: 20.5, react: 95.6, solid: 31.1, solid2: 53.9, svelte: 50.3, vue: 46.6, vapor: 70.9 } },
          { label: "Whole build", values: { angular: 95.4, lit: 22.9, preact: 24.0, react: 101.5, solid: 35.2, solid2: 58.2, svelte: 56.3, vue: 50.8, vapor: 75.3 } },
        ],
      },
    ],
  },
];
