# Design Tokens & Visual Language

Distilled from 11 flagship research blogs and interactive web publications (`Latent Space Programming`, `MIT HAN Lab PEAR`, `Thinking Machines`, `Apple ML Research`, `Transformer Circuits / Distill`, `AccelerateMD`, `Efficient RSI`, `Infrathon Blog`, `Infrathon Home`, `RSIBench`, `ciechanow.ski`).

---

## 1. Curated Theme Presets (6 Distinct Personalities)

Every preset follows the **3-tier neutral ink + 1 signature accent** rule. Never use pure `#000000` for body ink.

### Preset 1: `sand-terracotta` (Warm Editorial Band — *Latent Space Programming*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FBFAF7` | `#0C0D10` | Warm paper article canvas |
| `--band` | `#F1EEE6` | `#0B0B0D` | Full-width top hero band |
| `--band-rule` | `#D8D2C3` | `#2A2B31` | Hairline divider inside hero band |
| `--surface` | `#FFFFFF` | `#131519` | Panels & popovers |
| `--surface-2` | `#F1EFE9` | `#181B21` | Recessed controls / sunken tracks |
| `--ink` | `#15161A` | `#F2EFE8` | Primary headings & bold emphasis |
| `--ink-2` | `#4A4D55` | `#B9B6AE` | Body prose |
| `--muted` | `#7C7F88` | `#86847D` | Metadata, axis ticks, labels |
| `--line` | `#E2DFD7` | `#26282E` | Primary `1px` hairlines |
| `--accent` | `#9A4A0C` | `#FFB846` | Editorial burnt sienna / warm stage amber |
| `--accent-ink` | `#873F08` | `#FFB846` | Accessible text accent |
| `--accent-soft` | `rgba(154,74,12,0.09)` | `rgba(255,184,70,0.14)` | Highlight tint wash |

### Preset 2: `tufte-ink` (Museum Monograph — *Thinking Machines / Apple MLR / Distill*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FFFFFF` | `#111215` | Pure museum sheet |
| `--surface` | `#FFFFFF` | `#181A1F` | Figures & modals |
| `--surface-2` | `#F4F4F2` | `#21242B` | Subtle code / recessed tracks |
| `--ink` | `#181A1F` | `#F0F1F4` | Primary headings & serif titles |
| `--ink-2` | `#40444D` | `#BAC0CA` | Reading prose |
| `--muted` | `#6F7580` | `#8B929E` | Sidenotes, captions, dates |
| `--line` | `#E5E6E8` | `#2A2D35` | Clean horizontal rules |
| `--line-2` | `#C8CCD2` | `#3F4450` | Strong booktabs dividers |
| `--accent` | `#0155BF` | `#5DA4FF` | Crisp editorial cobalt |
| `--accent-ink` | `#0146A0` | `#82BAFF` | Text-safe link/citation cobalt |
| `--accent-soft` | `rgba(1,85,191,0.07)` | `rgba(93,164,255,0.13)` | Callout & active wash |
| `--mark` | `rgba(255,206,82,0.28)` | `rgba(255,206,82,0.18)` | Inline editorial highlight marker |

### Preset 3: `paper-amber` (Warm Alabaster — *MIT HAN Lab PEAR*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#F4F5F2` | `#111316` | Page canvas (warm alabaster) |
| `--surface` | `#FFFFFF` | `#191C21` | Elevated card / stage surface |
| `--surface-2` | `#EBECE8` | `#22262D` | Recessed tracks (segmented control, bars) |
| `--ink` | `#1C1F23` | `#EEF0F3` | Primary headings & bold emphasis |
| `--ink-2` | `#4B5159` | `#B8BFC9` | Secondary body prose |
| `--muted` | `#7A8088` | `#868E99` | Captions, metadata, axis ticks |
| `--line` | `#DFE1DC` | `rgba(255,255,255,0.09)` | Primary `1px` hairlines |
| `--accent` | `#D29B1C` | `#EEBE43` | Chart highlight / active indicator |
| `--accent-ink` | `#8F6B12` | `#F3D47E` | Accessible text-safe accent |
| `--accent-soft` | `#FBF2D6` | `rgba(238,190,67,0.14)` | Highlighted row / tag / callout wash |

### Preset 4: `studio-cobalt` (Pure White & Slate — *RSIBench / Infrathon Home*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FFFFFF` *(or `#F6F7F9` portal)* | `#101318` | Page canvas |
| `--surface` | `#FFFFFF` | `#181C24` | Cards & panels |
| `--surface-2` | `#F3F5F7` | `#1F2530` | Recessed tracks & table header tint |
| `--ink` | `#1D242E` | `#F1F3F8` | Primary headings & strong copy |
| `--ink-2` | `#4A535F` | `#C0C8D6` | Body prose |
| `--muted` | `#7B8189` | `#8E99AC` | Captions, eyebrows, units |
| `--line` | `#E7E9ED` | `#272F3C` | Hairline rules |
| `--accent` | `#345CCE` | `#8BA8FF` | Signature cobalt accent |
| `--accent-ink` | `#2749AC` | `#A7BFFF` | Text-safe link/metric cobalt |
| `--accent-soft` | `#EDF2FF` | `#212C45` | Active pill & top-row tint |

### Preset 5: `editorial-teal` (Precision Mist & Forest — *AccelerateMD / Efficient RSI*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FFFFFF` | `#141518` | Reading canvas |
| `--surface` | `#FCFEFA` | `#1C1E22` | Figure & chart surface |
| `--surface-2` | `#F3F6F5` | `#24272C` | Recessed control track / code bg |
| `--ink` | `#142128` | `#E6E7E9` | Primary headings |
| `--ink-2` | `#394B43` | `#B0B4BA` | Prose copy |
| `--muted` | `#5E6F67` | `#8C9198` | Metadata & axis ticks |
| `--line` | `#DBE3E5` | `#2C2F35` | Hairline rules |
| `--accent` | `#0A6F63` | `#5CC7B5` | Signature editorial teal |
| `--accent-ink` | `#085A50` | `#7AD6C7` | Text-safe teal |
| `--accent-soft` | `rgba(10,111,99,0.08)` | `rgba(92,199,181,0.12)` | Active pill / TL;DR wash |

### Preset 6: `scholar-rose` (Print Monograph — *Infrathon Blog*)
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FFFFFF` | `#131417` | Clean monograph sheet |
| `--surface` | `#FFFFFF` | `#1B1D22` | Figures & dialogs |
| `--surface-2` | `#F8F9FA` | `#23262D` | Code & BibTeX blocks |
| `--ink` | `#1F2328` | `#EAECEF` | Primary ink |
| `--ink-2` | `#3A3F45` | `#B7BCC4` | Serif body ink |
| `--muted` | `#6C757D` | `#8D949E` | Captions & dates |
| `--line` | `#E9ECEF` | `#2D313A` | Table & section rules |
| `--accent` | `#D6457A` | `#F07AA6` | Left callout bar / markers |
| `--accent-ink` | `#BD3566` | `#F48FB5` | Links & best table values |
| `--accent-soft` | `#FDF3FC` | `rgba(240,101,149,0.13)` | TL;DR wash & leading table row |

---

## 2. Harmonized Categorical Data Palette

| Series Slot | Light Hex | Dark Hex | Suggested Role |
| :--- | :--- | :--- | :--- |
| Series 1 (Cobalt) | `#2E6FD1` | `#5B9BF0` | Reference A / Model 1 |
| Series 2 (Terracotta) | `#C2512D` | `#E27855` | Reference B / Model 2 |
| Series 3 (Emerald) | `#0D876B` | `#3AC09E` | Ours / Leading Series |
| Series 4 (Ochre) | `#B97D10` | `#E0A838` | Series 4 |
| Series 5 (Plum) | `#B53E72` | `#DE6C9E` | Series 5 |
| Series 6 (Violet) | `#6E5CC4` | `#998BE6` | Series 6 |
| Baseline (Graphite) | `#8A94A0` | `#6C7787` | Stock / Control |

---

## 3. Diverse Typography Pairings (Bilingual EN + ZH Safe)

Vary font personality with the archetype instead of using one identical font combo everywhere:

- **Condensed Technical Editorial** (`band-stage`): `--font-display: "Inter Tight", "Inter", "PingFang SC", sans-serif` (700, `-0.035em`) + clean `Inter` prose + `JetBrains Mono`.
- **Print Monograph / Tufte** (`asymmetric-margin`, `scholar-rose`): `--font-serif: "Source Serif 4", "Iowan Old Style", "Charter", "Songti SC", Georgia, serif` for **display H1 and body prose** + crisp `Inter` metadata & sidenotes!
- **Monumental Sans + Serif Contrast** (`monumental-benchmark`): Tight `-apple-system` / `Inter` H1 (`-0.042em`) + classical serif thesis subtitle.
- **Quiet Humanist Essay** (`quiet-monograph`): `Hanken Grotesk` or `IBM Plex Sans` + `JetBrains Mono`.

**Mandatory Rendering Rules**:
- `-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;`
- `text-wrap: balance` on headings; `text-wrap: pretty` on prose & captions.
- `font-variant-numeric: tabular-nums` on every KPI, table, counter, timestamp, and chart axis.

---

## 4. Spatial Rhythm, Elevation & Motion

- **Prose Measure**: `660px–740px` for comfortable reading; breakout figures expand to `980px–1120px`.
- **Tufte Sidenote Column**: `220px–250px` right margin beside `680px` prose (`>=1120px`), collapsing into subtle indented notes below `1120px`.
- **Shadows**: Flat hairline by default; subtle studio lift (`0 1px 2px rgba(16,24,40,.03), 0 4px 16px rgba(16,24,40,.025)`) for portal cards; deep soft stage shadow (`0 24px 80px -36px rgba(18,26,38,.42)`) only for floating hero frames & dialogs.
- **Motion**: `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`, short `150ms–200ms` transitions, mandatory `@media (prefers-reduced-motion: reduce)`.
