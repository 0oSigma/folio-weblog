# Component Patterns & Interactive Recipes

Concrete HTML/CSS/JS patterns distilled from the reference pages. Combine only what the content truly needs.

---

## 1. Archetype Hero Patterns (Pick ONE — Never Repeat the Same Hero!)

### Variant A: Tinted Top Band + Left-Aligned Ledger + 16:9 Live Stage (`band-stage`, *Latent Space Programming*)
No top navbar! A warm tinted full-width band holds a left-aligned condensed H1, a single round theme button, a hairline `dt/dd` metadata ledger, and a 16:9 dark interactive showcase stage directly underneath.

```html
<div class="ae-band" id="top">
  <div class="ae-band-in">
    <header class="ae-band-head">
      <div>
        <h1 class="ae-band-title">Steering Physical Solvers in Latent Space</h1>
        <p class="ae-band-dek">Concise one-sentence thesis explaining the interactive stage below.</p>
      </div>
      <div class="ae-band-tools">
        <button type="button" class="ae-circle-btn" id="theme-toggle" aria-label="Toggle theme">◐</button>
      </div>
      <dl class="ae-ledger">
        <div><dt>Authors</dt><dd>Name A, Name B, Name C</dd></div>
        <div><dt>Affiliation</dt><dd>Institute / Lab</dd></div>
        <div><dt>Published</dt><dd><time datetime="2026-12">December 2026</time></dd></div>
        <div><dt>Resources</dt><dd><a href="#code">Code</a> · <a href="#cite">BibTeX</a></dd></div>
      </dl>
    </header>

    <div class="ae-stage-wrap">
      <div class="ae-stage">
        <canvas id="hero-stage-canvas"></canvas>
        <div class="ae-stage-overlay">
          <div><span class="ae-stage-tag">DEMO 01</span><strong class="ae-stage-title">Scenario Name</strong></div>
          <span class="ae-stage-badge">Interactive Canvas</span>
        </div>
      </div>
      <div class="ae-stage-bar">
        <p class="ae-stage-note">Caption synced to active scenario.</p>
        <div class="ae-stage-ctl"><!-- toggle pills + prev/next buttons --></div>
      </div>
    </div>
  </div>
</div>
```

### Variant B: Asymmetric 12-Col Split Header + Right-Hand Tufte Sidenotes (`asymmetric-margin`, *Apple MLR / Thinking Machines / Distill*)
Zero centered wordmark and zero KPI strip! Left 3 columns carry quiet category/date/links; right 9 columns carry a stately left-aligned serif (or sans) sentence title; body paragraphs pair with right-margin numbered sidenotes.

```html
<header class="ae-split-hero" id="top">
  <div class="ae-split-meta">
    <span class="ae-meta-cat">Sensory Physics · Vol. IV</span>
    <span class="ae-meta-date">Winter 2026</span>
    <nav class="ae-meta-links" aria-label="Sections">
      <a href="#sec1">01 Thesis</a>
      <a href="#sec2">02 Interactive Lab</a>
    </nav>
  </div>
  <div class="ae-split-title">
    <h1>Why a 2°C shift transforms a pour-over from bright citrus into velvet caramel.</h1>
    <p class="ae-split-dek">Quiet editorial summary directly beneath a natural left-aligned serif title.</p>
    <p class="ae-split-byline">Editorial Journal · 12 min interactive read</p>
  </div>
</header>

<!-- Tufte Body Row with Right-Hand Margin Sidenote -->
<div class="ae-tufte-grid">
  <div class="ae-tufte-main">
    <p>Prose paragraph referencing a nuance.<sup class="ae-sn-ref">1</sup></p>
  </div>
  <aside class="ae-sidenote">
    <span class="ae-sn-num">1</span> Right-margin commentary aligned cleanly beside its paragraph; collapses neatly inline on screens below 1100px.
  </aside>
</div>
```

### Variant C: Quiet Left-Aligned Essay Header (`quiet-monograph`, *Efficient RSI / Infrathon Blog*)
Zero hero spectacle — compact left-aligned title, muted subtitle, date, hairline rule, jumping straight into a TL;DR box and opening prose above the fold.

### Variant D: Frosted Topbar + Monumental Centered Hero + Hairline KPI Strip (`monumental-benchmark`, *AccelerateMD / RSIBench*)
Reserve this classic centered display treatment specifically for benchmarks and headline metric releases:

```html
<header class="ae-nav" id="top-nav">
  <div class="ae-nav-in">
    <a class="ae-brand" href="#top">
      <span class="ae-brand-mark" aria-hidden="true"></span>
      <span>Project<strong>Name</strong></span>
      <span class="ae-version">v1.0</span>
    </a>
    <nav class="ae-nav-links" aria-label="Primary">
      <a href="#overview">Overview</a>
      <a href="#results">Results</a>
    </nav>
    <div class="ae-nav-actions">
      <div class="ae-seg" role="group" aria-label="Language">
        <button type="button" aria-pressed="true" data-lang="en">EN</button>
        <button type="button" aria-pressed="false" data-lang="zh">中文</button>
      </div>
      <button type="button" class="ae-icon-btn" id="theme-toggle" aria-label="Toggle theme">◐</button>
    </div>
  </div>
</header>
```

---

## 2. Monumental Hero + Hairline KPI Strip (`monumental-benchmark`)

Combines RSIBench's status eyebrow, AccelerateMD's giant tight-tracked sans H1 + editorial serif question, and a crisp hairline-bordered `<dl>` stat strip.

```html
<section class="ae-hero" id="top">
  <div class="ae-eyebrow">
    <span class="ae-dot" aria-hidden="true"></span>
    <span>TECHNICAL REPORT · DECEMBER 2026</span>
  </div>
  <h1 class="ae-hero-title">Flash<span>Spec</span></h1>
  <p class="ae-hero-question">
    Can autonomous agents saturate modern Tensor Cores from scratch?
  </p>
  <p class="ae-hero-dek">
    We evaluate six frontier coding agents across 18 production CUDA workloads under an 8-hour wall-clock budget.
  </p>
  <div class="ae-hero-actions">
    <a class="ae-btn ae-btn-primary" href="#leaderboard">Explore Leaderboard</a>
    <a class="ae-btn" href="#trajectories">Inspect Trajectories</a>
    <a class="ae-btn" href="#reproduce">Reproduce</a>
  </div>
  <dl class="ae-kpi-strip">
    <div class="is-primary">
      <dt>Peak end-to-end speedup</dt>
      <dd>3.42<span class="ae-unit">×</span></dd>
    </div>
    <div>
      <dt>Peak Tensor Core MFU</dt>
      <dd>78.6<span class="ae-unit">%</span></dd>
    </div>
    <div>
      <dt>Workloads verified</dt>
      <dd>18<span class="ae-unit"> / 18</span></dd>
    </div>
    <div>
      <dt>GPU budget per agent</dt>
      <dd>8<span class="ae-unit">h · Single GPU</span></dd>
    </div>
  </dl>
</section>
```

---

## 3. Dual-Measure Body Layout + Sticky Left TOC Rail

Centered prose (`720px–780px`) with wide figure slots (`1040px–1180px`) and a quiet sticky left TOC (`188px`) highlighted by a `1.5px` accent rail.

```html
<div class="ae-shell">
  <aside class="ae-toc" aria-label="Table of contents">
    <p class="ae-toc-title">Contents</p>
    <ol>
      <li><a href="#tldr" aria-current="true"><span>00</span>TL;DR</a></li>
      <li><a href="#leaderboard"><span>01</span>Leaderboard</a></li>
      <li><a href="#trajectories"><span>02</span>Agent Trajectories</a></li>
      <li><a href="#explainer"><span>03</span>Roofline &amp; Verification</a></li>
      <li><a href="#matrix"><span>04</span>Workload Matrix</a></li>
      <li><a href="#reproduce"><span>05</span>Reproduce &amp; Cite</a></li>
    </ol>
  </aside>

  <article class="ae-article">
    <!-- Mobile collapsible TOC (shown < 1100px) -->
    <details class="ae-toc-mobile">
      <summary>Contents</summary>
      <ol>...</ol>
    </details>
    <!-- Chapters go here -->
  </article>
</div>
```

Scroll-spy JS (lightweight `IntersectionObserver`):
```js
const tocLinks = [...document.querySelectorAll('.ae-toc a[href^="#"]')];
const sections = tocLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const spy = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    tocLinks.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === `#${e.target.id}` ? 'true' : 'false'));
  }
}, { rootMargin: '-18% 0px -70% 0px' });
sections.forEach(s => spy.observe(s));
```

---

## 4. Apple Segmented Control & Pill Stepper

Use `.ae-seg` for mutually exclusive views (tabs, metrics, languages, dataset splits). Never use bulky browser `<select>` dropdowns when 2–5 options fit cleanly in a segmented pill.

```html
<div class="ae-seg" role="tablist" aria-label="Metric view">
  <button role="tab" aria-selected="true" data-view="speedup">Speedup (×)</button>
  <button role="tab" aria-selected="false" data-view="mfu">Tensor MFU (%)</button>
  <button role="tab" aria-selected="false" data-view="cost">Cost Efficiency</button>
</div>
```

For sequential walkthroughs (Efficient RSI style), use soft rounded pill steppers paired with an optional inline range slider:
```html
<div class="ae-steps">
  <button type="button" class="ae-pill is-active" data-step="0">1. Baseline</button>
  <button type="button" class="ae-pill" data-step="1">2. Tiled SMEM</button>
  <button type="button" class="ae-pill" data-step="2">3. Async TMA</button>
  <label class="ae-slider-ctl">
    <span>Compute intensity</span>
    <input type="range" min="8" max="256" value="96" id="ai-slider">
    <output id="ai-out">96 FLOP/B</output>
  </label>
</div>
```

---

## 5. Editorial Callouts (TL;DR & Key Finding)

No heavy alert icons or saturated background boxes — just a calm left accent bar on whisper-soft surface tint:

```html
<aside class="ae-tldr" aria-label="Summary">
  <div class="ae-kicker">TL;DR</div>
  <p><strong>Key takeaway in one crisp sentence.</strong> Follow with 2–3 tight quantitative findings using tabular figures.</p>
</aside>

<blockquote class="ae-finding">
  <p><strong>Finding 1 — Verification speed caps discovery rate.</strong> Cutting benchmark turnaround from 140s to 9s unlocks 6.8× more valid kernel mutations within the same GPU budget.</p>
</blockquote>
```

---

## 6. Borderless Multi-Panel Figures (`.ae-duo` / `.ae-trio`)

Borrowing PEAR Blog's most elevated editorial move: instead of putting 2 or 3 charts inside heavy separate card boxes, place them directly on the page canvas separated by a single `1px` vertical hairline (`::before` rule that flips horizontal on mobile).

```html
<figure class="ae-figure">
  <div class="ae-duo">
    <div class="ae-panel">
      <div class="ae-panel-kicker">Panel A</div>
      <h4 class="ae-panel-title">Speedup scaling across problem sizes</h4>
      <div class="ae-panel-chart"><!-- Inline SVG or Canvas --></div>
    </div>
    <div class="ae-panel">
      <div class="ae-panel-kicker">Panel B</div>
      <h4 class="ae-panel-title">Memory bandwidth saturation</h4>
      <div class="ae-panel-chart"><!-- Inline SVG or Canvas --></div>
    </div>
  </div>
  <figcaption><strong>Figure 2.</strong> Direct comparison without nested card chrome; vertical hairlines keep the eye on the data.</figcaption>
</figure>
```

---

## 7. Pure-CSS Score Bar Leaderboard (AccelerateMD Pattern)

Zero dependencies, pixel-sharp at any DPI, accessible, with direct tabular value labels and `repeating-linear-gradient` gridlines:

```html
<ol class="ae-bars">
  <li class="ae-bar-row is-lead" style="--series:#0D876B; --pct:86%;">
    <div class="ae-bar-name">
      <span class="ae-series-dot"></span>
      <div><b>Agent Alpha</b><small>8h · 42 commits</small></div>
    </div>
    <div class="ae-bar-track">
      <div class="ae-bar-fill"></div>
      <span class="ae-bar-val">3.42×</span>
    </div>
  </li>
</ol>
```

---

## 8. Retina-Sharp Interactive HTML5 Canvas Charts

When plotting dense time-series trajectories or Pareto frontiers on `<canvas>`:
1. Always scale backing resolution by `Math.min(window.devicePixelRatio || 1, 2)` and re-render on `ResizeObserver`.
2. Draw crisp hairline grids (`rgba(128,140,152,0.18)`), stepped/smooth series lines (`lineWidth = 2.25`, `lineCap = 'round'`), subtle end-point markers, and interactive hover crosshairs.
3. Pair `<canvas>` with HTML `<button>` milestone pins (`position: absolute; transform: translate(-50%,-50%)`) so milestones are keyboard-focusable, accessible, and crisp at any zoom.
4. Keep floating tooltips inside plot bounds (`left: clamp(...)`), styled in solid ink or frosted surface (`backdrop-filter: blur(8px)`).

---

## 9. Publication Tables & Filterable Matrix

- Horizontal hairlines only (`border-bottom: 1px solid var(--line)`), **zero** vertical cell borders.
- Top/bottom booktabs-style boundary (`1.5px solid var(--ink)` or `2px` header underline).
- Numeric columns right-aligned with `font-variant-numeric: tabular-nums`.
- Highlight the best cell per column (`font-weight: 650; color: var(--accent-ink)`) and tint our/leading row with `var(--accent-soft)`.
- Wrap in `.ae-table-scroll { overflow-x: auto; }` for narrow screens.

---

## 10. Copyable Terminal / BibTeX Block & Lightbox `<dialog>`

- Dark-charcoal or deep-forest terminal header bar (`min-height: 40px`) with filename/shell label and a crisp `Copy` button that swaps to `Copied ✓` for 1.8s.
- Use native HTML `<dialog class="ae-dialog">` with `::backdrop { background: rgba(18, 24, 34, 0.62); backdrop-filter: blur(4px); }` for figure zoom or trace inspection modals — zero external modal libraries required.
