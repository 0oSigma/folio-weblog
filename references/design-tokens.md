# Design Tokens & Visual Language

Distilled from six benchmark/research showcase sites (`AccelerateMD`, `Efficient RSI`, `MIT HAN Lab PEAR`, `Infrathon Blog`, `Infrathon Home`, `RSIBench`).

---

## 1. Curated Theme Presets

Every preset follows the **3-tier neutral ink + 1 signature accent** rule. Never use pure `#000000` for body ink.

### Preset A: `paper-amber` (Warm Alabaster Paper — *PEAR style*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#F4F5F2` | `#111316` | Page canvas (warm alabaster) |
| `--surface` | `#FFFFFF` | `#191C21` | Elevated card / stage surface |
| `--surface-2` | `#EBECE8` | `#22262D` | Recessed tracks (segmented control, bars) |
| `--ink` | `#1C1F23` | `#EEF0F3` | Primary headings & bold emphasis |
| `--ink-2` | `#4B5159` | `#B8BFC9` | Secondary body prose |
| `--muted` | `#7A8088` | `#868E99` | Captions, metadata, axis ticks |
| `--line` | `#DFE1DC` | `rgba(255,255,255,0.09)` | Primary `1px` hairlines |
| `--line-2` | `#CFD2CC` | `rgba(255,255,255,0.16)` | Interactive borders & active hairlines |
| `--accent` | `#D29B1C` | `#EEBE43` | Chart highlight / active indicator |
| `--accent-ink` | `#8F6B12` | `#F3D47E` | Accessible text-safe accent |
| `--accent-soft` | `#FBF2D6` | `rgba(238,190,67,0.14)` | Highlighted row / tag / callout wash |

### Preset B: `studio-cobalt` (Cupertino Pure White & Slate — *RSIBench / Infrathon Home style*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FFFFFF` *(or `#F6F7F9` for portal)* | `#101318` | Page canvas |
| `--surface` | `#FFFFFF` | `#181C24` | Cards & panels |
| `--surface-2` | `#F3F5F7` | `#1F2530` | Recessed tracks & table header tint |
| `--ink` | `#1D242E` | `#F1F3F8` | Primary headings & strong copy |
| `--ink-2` | `#4A535F` | `#C0C8D6` | Body prose |
| `--muted` | `#7B8189` | `#8E99AC` | Captions, eyebrows, units |
| `--line` | `#E7E9ED` | `#272F3C` | Hairline rules |
| `--line-2` | `#D5DBE4` | `#364154` | Input / button borders |
| `--accent` | `#345CCE` | `#8BA8FF` | Signature cobalt accent |
| `--accent-ink` | `#2749AC` | `#A7BFFF` | Text-safe link/metric cobalt |
| `--accent-soft` | `#EDF2FF` | `#212C45` | Active pill & top-row tint |

### Preset C: `editorial-teal` (Precision Mist & Forest — *AccelerateMD / Efficient RSI style*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FFFFFF` | `#141518` | Reading canvas |
| `--surface` | `#FCFEFA` | `#1C1E22` | Figure & chart surface |
| `--surface-2` | `#F3F6F5` | `#24272C` | Recessed control track / code bg |
| `--ink` | `#142128` | `#E6E7E9` | Primary headings |
| `--ink-2` | `#394B43` | `#B0B4BA` | Prose copy |
| `--muted` | `#5E6F67` | `#8C9198` | Metadata & axis ticks |
| `--line` | `#DBE3E5` | `#2C2F35` | Hairline rules |
| `--line-2` | `#C4D0CF` | `#41454D` | Stronger dividers |
| `--accent` | `#0A6F63` | `#5CC7B5` | Signature editorial teal |
| `--accent-ink` | `#085A50` | `#7AD6C7` | Text-safe teal |
| `--accent-soft` | `rgba(10,111,99,0.08)` | `rgba(92,199,181,0.12)` | Active pill / TL;DR wash |

### Preset D: `scholar-rose` (Print Monograph — *Infrathon Blog style*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FFFFFF` | `#131417` | Clean monograph sheet |
| `--surface` | `#FFFFFF` | `#1B1D22` | Figures & dialogs |
| `--surface-2` | `#F8F9FA` | `#23262D` | Code & BibTeX blocks |
| `--ink` | `#1F2328` | `#EAECEF` | Primary ink |
| `--ink-2` | `#3A3F45` | `#B7BCC4` | Serif body ink |
| `--muted` | `#6C757D` | `#8D949E` | Captions & dates |
| `--line` | `#E9ECEF` | `#2D313A` | Table & section rules |
| `--line-2` | `#CED4DA` | `#434956` | Heavy table header / spec dividers |
| `--accent` | `#D6457A` | `#F07AA6` | Left callout bar / markers |
| `--accent-ink` | `#BD3566` | `#F48FB5` | Links & best table values |
| `--accent-soft` | `#FDF3FC` | `rgba(240,101,149,0.13)` | TL;DR wash & leading table row |

---

## 2. Harmonized Categorical Data Palette (For Multi-Series Charts)

Desaturated just enough to harmonize with daylight paper (never electric neon):

| Series Slot | Light Hex | Dark Hex | Suggested Semantic |
| :--- | :--- | :--- | :--- |
| Series 1 (Cobalt) | `#2E6FD1` | `#5B9BF0` | Flagship / Reference A |
| Series 2 (Terracotta) | `#C2512D` | `#E27855` | Frontier Model B |
| Series 3 (Emerald) | `#0D876B` | `#3AC09E` | Frontier Model C / Ours |
| Series 4 (Ochre) | `#B97D10` | `#E0A838` | Frontier Model D |
| Series 5 (Plum) | `#B53E72` | `#DE6C9E` | Frontier Model E |
| Series 6 (Violet) | `#6E5CC4` | `#998BE6` | Frontier Model F |
| Baseline (Graphite) | `#8A94A0` | `#6C7787` | Stock / Baseline / Control |

**Pro Tip (`color-mix()` bar gradients from AccelerateMD)**:
Give horizontal score bars subtle optical depth without harshness:
```css
--bar-low: color-mix(in srgb, var(--series) 24%, var(--surface));
--bar-high: color-mix(in srgb, var(--series) 74%, var(--surface));
background: linear-gradient(to right, var(--bar-low), var(--bar-high));
```

---

## 3. Typography System

### Font Stacks (Bilingual EN + ZH Safe)
```css
--font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "DM Sans",
             "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Segoe UI", sans-serif;
--font-serif: "Source Serif 4", "Iowan Old Style", "Charter", "Songti SC",
              "Noto Serif SC", Georgia, serif;
--font-mono: "JetBrains Mono", "Geist Mono", "SF Mono", ui-monospace,
             SFMono-Regular, Menlo, Consolas, monospace;
```
Optional Google Fonts import (lightweight, `display=swap`):
`Inter` (400–700) + `Source Serif 4` (400–600, italic) + `JetBrains Mono` (400–500). Always keep native `-apple-system` / `PingFang SC` fallbacks so the page renders instantaneously with true Apple feel even offline.

### Type Scale & Optical Tracking
| Level | Size (`clamp`) | Weight | Line Height | Letter Spacing | Family |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Monumental Hero H1 | `clamp(40px, 7vw, 88px)` | `650–750` | `1.04–1.08` | `-0.04em` | `--font-sans` |
| Editorial Hero H1 | `clamp(32px, 4.2vw, 54px)` | `600–700` | `1.10–1.16` | `-0.028em` | `--font-sans` |
| Hero Thesis Subtitle | `clamp(20px, 2.8vw, 34px)` | `400–500` | `1.22–1.34` | `-0.022em` | `--font-serif` |
| Chapter H2 | `clamp(24px, 2.8vw, 34px)` | `600–700` | `1.18–1.25` | `-0.025em` | `--font-sans` *(or serif)* |
| Subsection H3 | `clamp(18px, 2vw, 22px)` | `600–650` | `1.30–1.38` | `-0.015em` | `--font-sans` |
| Standfirst / Lead | `18px–20px` | `400` | `1.55–1.65` | `-0.005em` | `--font-sans` or `--font-serif` |
| Prose Body | `16.5px–17.5px` | `400` | `1.72–1.84` | `0` | `--font-serif` *(monograph)* or `--font-sans` *(technical)* |
| UI / Table / Caption | `13px–14.5px` | `400–500` | `1.50–1.60` | `0` | `--font-sans` |
| Eyebrow / Kicker | `11px–12px` | `600` | `1.3` | `+0.08em` uppercase | `--font-mono` or `--font-sans` |
| KPI Figure (`<dd>`) | `clamp(26px, 3.6vw, 44px)` | `600–700` | `1.05` | `-0.035em` | `--font-sans` + `tabular-nums` |

**Mandatory Rendering Properties**:
- `body`: `-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;`
- Headings: `text-wrap: balance;`
- Paragraphs & captions: `text-wrap: pretty;`
- Numbers: `font-variant-numeric: tabular-nums;`

---

## 4. Radii, Shadows, Frosted Chrome & Motion

- **Radii**:
  - Inline tags / badges / code chips: `5px–6px`
  - Standard buttons, inputs, table containers: `8px–10px`
  - Cards & figure shells: `12px–16px`
  - Cinematic hero media stage: `20px–22px`
  - Pills, status badges, segmented thumbnails: `999px`
- **Shadows (Use Sparingly)**:
  - Segmented thumb: `0 1px 3px rgba(20, 30, 50, 0.12)`
  - Portal card (subtle studio lift): `0 1px 2px rgba(16, 24, 40, 0.03), 0 4px 16px rgba(16, 24, 40, 0.025)`
  - Floating tooltip / popover: `0 10px 28px rgba(20, 26, 36, 0.14)`
  - Hero showcase stage / modal dialog: `0 24px 80px -36px rgba(20, 28, 38, 0.42)`
- **Frosted Chrome**:
  - Sticky header: `background: color-mix(in srgb, var(--bg) 84%, transparent); backdrop-filter: saturate(140%) blur(12px);`
  - Dark media overlay pill: `background: rgba(12, 16, 20, 0.46); border: 1px solid rgba(255, 255, 255, 0.15); backdrop-filter: saturate(130%) blur(16px);`
- **Motion Curves**:
  - Primary Apple deceleration: `--ease: cubic-bezier(0.2, 0.7, 0.2, 1);`
  - Micro-interaction duration: `150ms–200ms` (color, border, subtle `-1px`/`-2px` hover translate)
  - Chart / reveal choreography: `650ms–900ms var(--ease)` staggered by `60ms–80ms` via `IntersectionObserver` (fire once).
  - Always disable non-essential transitions inside `@media (prefers-reduced-motion: reduce)`.
