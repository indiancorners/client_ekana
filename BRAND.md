# BRAND.md — EKANA · Brand Identity

**Version**: v1.0
**Date**: 17 May 2026
**Owner**: Jatin Kumar (Monolith Studio)
**Source of truth**: `PRODUCT.md §12` (Design System & Guidelines)
**Status**: Wordmark fully locked — English/Latin, type-only, Source Serif 4 Display (Google Fonts, free).

---

## 0 · Document Map

1. Brand essence
2. Wordmark — recommended direction
3. Typeface candidates + rationale
4. Construction rules (spacing, sizing, alignment)
5. Color usage on wordmark
6. Clearspace + minimum size
7. Wordmark — do / don't
8. Sub-brand lockups (DevoteConnect / MandirOS)
9. Voice & tone
10. Photography direction
11. Pattern + motif usage (yantra / mandala)
12. Logo + brand asset library structure
13. Changelog

---

## 1 · Brand Essence

| Attribute | Position |
|---|---|
| **Personality** | Calm authority. Scholarly, not academic. Devotional, not ornate. |
| **Posture** | Infrastructure, not vendor. Foundation, not feature. |
| **Voice analog** | A senior librarian who's also a software architect. |
| **What it isn't** | Loud, saffron-everywhere, devotional kitsch, SaaS-tech-bro, generic startup. |
| **Single-line essence** | *Ekana is the quiet operating layer that lets temples and devotees do their actual work — devotion, service, community — without friction.* |

---

## 2 · Wordmark — Recommended Direction

**Decision (per Jatin, 17 May 2026)**: wordmark only, English/Latin script only at MVP. No icon/symbol mark.

**Locked direction**:

> **`EKANA`** set in **Source Serif 4 Display · Regular · uppercase · tight tracking (–20 to –30 units)**

**Why**:
- Google Fonts, free — no licensing cost or dependency at any scale
- Display weight has credible proportions; uppercase reads institutional, matches "infrastructure layer" thesis
- Tight tracking compresses the five letters into a single coherent visual unit
- Reads cleanly at small sizes
- Pairs with Inter (body sans) without friction — both Google Fonts, both free
- Upgradeable to Tiempos Headline or GT Sectra later if Jatin wants to invest in licensing — zero rework needed, one token swap in `design-tokens.json`

---

## 3 · Typeface Candidates

| Family | License | Pros | Cons |
|---|---|---|---|
| **Source Serif 4 Display** | **Open (Google Fonts)** | **Free; credible; web-safe; upgradeable later** | **LOCKED — active choice** |
| Tiempos Headline | Commercial (Klim) | Premium feel; paper-grade | ~$300; not purchased |
| GT Sectra Display | Commercial (Grilli) | Distinctive editorial craft | Pricier; not purchased |
| Domaine Display | Commercial (Klim) | Warmer, very premium | Not purchased |
| EB Garamond / Cormorant | Open | Devotional gravitas | Reads dated for infrastructure positioning |

**Active choice**: Source Serif 4 Display — free, Google Fonts, upgradeable to Tiempos/GT Sectra with a single token swap if needed later.

---

## 4 · Construction Rules

```
┌──────────────────────────────────────────────┐
│                                              │
│   E   K   A   N   A                          │   ← cap-height H
│                                              │
│   ←—— wordmark width = ~7.4H ——→             │   ← measured at default tracking
│                                              │
└──────────────────────────────────────────────┘
```

| Attribute | Spec |
|---|---|
| Script | Latin uppercase, all caps |
| Weight | Regular (400). Never bold. |
| Tracking | –20 to –30 units (per Adobe/CSS letter-spacing scale) at body+ sizes; +10 to +20 at small sizes for legibility |
| Optical centering | The visual centre sits ~52% from the left edge (the wider `K` shifts perceived weight); centre using optical, not metric, alignment |
| Baseline | Wordmark sits on a single baseline. No subscript, no descenders. |
| Capitalisation | Always `EKANA`. Never `Ekana` in the mark itself (title case allowed only in running body text). |

**Forbidden**:
- ❌ Italics on the wordmark
- ❌ Bold weight
- ❌ Outline / stroke
- ❌ Drop shadow
- ❌ Gradient fill
- ❌ Embossing
- ❌ Letter-by-letter color variation
- ❌ Custom ligatures or stylistic alternates (keep it clean)

---

## 5 · Color Usage on Wordmark

### Primary lockups

| Background | Wordmark color | Token |
|---|---|---|
| Paper (light) | Ink | `--ink` `#1D1B16` |
| Paper-raised (white) | Ink | `--ink` `#1D1B16` |
| Saffron-tinted hero (rare) | Paper | `--paper` `#FAF6EE` |
| Dark mode paper | Paper | `--paper` `#FAF6EE` |
| Photography (overlay scenarios) | Paper | `--paper` `#FAF6EE` with subtle paper-shadow at 8% opacity |

### Accent variant (sparing use)

- A single saffron underline (`--saffron-500`) beneath the wordmark is allowed for hero contexts (landing slide 1, pitch deck cover).
- Underline weight: 2px at H ≥ 48px; 1.5px at H ≥ 32px; do not use underline below H 32px.
- Underline length: 90% of wordmark width, optically centered.

### Forbidden colors

- ❌ Saffron-as-wordmark-fill (reserves saffron for action, not identity)
- ❌ Gold-as-wordmark-fill (reserves gold for accolades only)
- ❌ Any color outside the locked palette (`PRODUCT.md §12.2`)

---

## 6 · Clearspace + Minimum Size

### Clearspace

Minimum padding around the wordmark on all sides = **height of the cap (H)**.

```
        ┌─── H ───┐
        │         │
   ┌────┴─────────┴────┐
   │                   │
H  │     E K A N A     │  H
   │                   │
   └────┬─────────┬────┘
        │         │
        └─── H ───┘
```

### Minimum size

| Context | Min cap-height |
|---|---|
| Print | 12pt cap-height (~16px equiv) |
| Web | 18px cap-height |
| Favicon | 24×24 raster (wordmark may abbreviate to monogram `E` in Phase 2 — flagged, not built) |
| App icon | Phase 2 (not in MVP) |

---

## 7 · Wordmark — Do / Don't

### ✓ Do

- Use Tiempos Headline Regular uppercase, –20 tracking
- Place on paper (cream) or paper-raised (white) backgrounds
- Maintain full clearspace
- Pair with Söhne body sans for tagline / subtext below
- Add saffron underline accent only in hero/cover contexts

### ✕ Don't

- Don't bold, italicise, outline, shadow, gradient, emboss
- Don't recolor in saffron or gold
- Don't rotate or skew
- Don't place over busy photography without paper-shadow overlay
- Don't add a symbol/icon next to it (decision LK-08: type-only)
- Don't translate into Devanagari script (Phase 1.5 may add a Devanagari pairing *below* the Latin wordmark, but the Latin mark remains the canonical identity)
- Don't pair with any sans other than Söhne / Inter

---

## 8 · Sub-Brand Lockups

Both products live under the EKANA parent. Lockup conventions:

### DevoteConnect

```
EKANA
DevoteConnect
```

- `EKANA` in Tiempos Headline Regular, cap-height H
- `DevoteConnect` in Söhne Medium, x-height = 0.45H
- Stacked, left-aligned (preferred) or center-aligned
- 4px gap between lines

### MandirOS

```
EKANA
MandirOS
```

- Same construction
- `MandirOS` in Söhne Medium, x-height = 0.45H

### When to use parent vs sub-brand

| Surface | Lockup |
|---|---|
| Landing page header | Parent only — `EKANA` |
| Landing page sub-product sections | Sub-brand — `EKANA / DevoteConnect` |
| DevoteConnect app header | Parent only — `EKANA` (sub-product is implicit) |
| MandirOS app header | Parent only — `EKANA` |
| Pitch deck cover | Parent only |
| Pitch deck product slides | Sub-brand stacked lockup |
| Marketing / press / external | Parent only |

---

## 9 · Voice & Tone

### Voice (constant)

- **Calm** — never urgent, never breathless
- **Confident** — direct sentences, no hedging
- **Restrained** — uses less, says more
- **Respectful** — devotional context demands it; no irony, no irreverence
- **Specific** — numbers, names, dates over abstractions
- **Bilingual-aware** — uses Sanskrit/Hindi devotional terms inline naturally (Seva, Darshan, Prasad, Bhog) without italicising or translating

### Tone (varies by surface)

| Surface | Tone |
|---|---|
| Landing hero | Quietly ambitious. Like a manifesto, not a brochure. |
| Onboarding | Gentle, brief, encouraging. Earns trust quickly. |
| Devotee feed | Conversational, warm. Like a friend who reads the bhagavad. |
| MandirOS dashboard | Operational, precise. Like a treasurer's notebook. |
| Pitch deck | Authoritative, evidence-led. Like a senior architect presenting a thesis. |
| Error states | Apologetic, useful. Tells the user what happened + what to do. |
| Compliance/legal | Clear, plain English. Never legalese-as-shield. |

### Words we use

- *Seva* (not "service")
- *Darshan* (not "viewing")
- *Prasad* (not "offering")
- *Aarti* (not "ceremony")
- *Devotee* (not "user" in user-facing copy; "user" allowed in product docs)
- *Temple* (not "religious institution" — direct, human)
- *Contribute / Offer* (not "pay" or "buy" — devotional context)
- *Track your journey* (not "earn rewards")

### Words we don't use

- ❌ "Awesome", "amazing", "incredible" — generic
- ❌ "Revolutionary", "disruptive", "game-changing" — tech-bro
- ❌ "Pious", "holy", "righteous" — performative
- ❌ "Just a few clicks away" — saleable
- ❌ "Join thousands of devotees!" (in pre-pilot copy) — dishonest at our scale
- ❌ Exclamation marks in product UI (allowed sparingly in marketing, max one per page)
- ❌ Emoji in product UI (allowed in casual marketing copy only — newsletter, tweets)

### Voice examples

| Don't | Do |
|---|---|
| "Welcome! Get ready to embark on your spiritual journey!" | "Welcome. Let's set up your profile." |
| "Boom! Your donation was successful." | "Donation received. Thank you. Receipt sent to your email." |
| "Oops! Something went wrong." | "Pranam — something broke on our side. We've logged it. Please try again." |
| "Don't miss this exclusive event!" | "Limited seats. The countdown begins now." |
| "Track your awesome seva journey!" | "Your seva, recorded." |

---

## 10 · Photography Direction

### What we want

- **Warm-toned**, natural light, daylight or golden-hour
- **Candid moments** — devotees in mid-action, not posed
- **Honest scale** — wide shots that show context (temple, crowd, ritual), not just close-ups of deity
- **Diversity of devotees** — age, gender, region — but always Indian/Hindu context at MVP
- **Real ISKCON Ghaziabad photography** for pilot launch — commission a 1-day shoot

### What we avoid

- ❌ Stock photography of "Indians praying" — feels generic + tokenistic
- ❌ AI-generated devotional imagery — religious accuracy + consent demands real people/real temples
- ❌ Over-stylised filters (HDR, fake film grain at >4%, saturated saffron+gold edits)
- ❌ Deity-close-up imagery owned by the temple unless explicit written permission
- ❌ "Spiritual" stock — gurus on mountaintops, lotus close-ups, hands in namaste isolated on white

### Treatment

- 16:9 for hero / event cards
- 4:5 for temple cards
- 1:1 for profile / circular avatars
- Slight grain at 4%, warm-tone preserved
- No vignette
- No heavy color grading — let the original warmth read

---

## 11 · Pattern + Motif Usage

Subtle yantra / mandala line art may be used as section dividers, watermarks, or empty-state illustrations.

### Rules

- Stroke weight: 1pt at 100% scale, scales proportionally
- Opacity: 4–8% on paper backgrounds; never above 12%
- Position: edges, corners, large empty surfaces — never behind content text
- Source: line art, not photographic; geometric, not figurative

### Permitted motifs

- Sri Yantra (abstract geometric)
- Generic 6-point mandala (no deity-specific iconography)
- Lotus-line bottom border (decorative only)
- Conch (shankha) outline as section transition (sparing)

### Forbidden motifs

- ❌ Specific deity silhouettes (Krishna, Rama, etc.) as decoration — religious accuracy concerns
- ❌ Religious symbols repurposed as branding (Om, swastika) — too loaded
- ❌ AI-generated mandala backgrounds — usually inaccurate

---

## 12 · Logo + Brand Asset Library Structure

Once tokens + wordmark are finalised, organise as:

```
ekana-brand/
├── 01_wordmark/
│   ├── ekana-wordmark-ink.svg
│   ├── ekana-wordmark-ink.png (1x/2x/3x)
│   ├── ekana-wordmark-paper.svg (for dark backgrounds)
│   ├── ekana-wordmark-with-underline.svg
│   └── ekana-wordmark-stacked-devoteconnect.svg
├── 02_color/
│   ├── tokens.json (machine-readable)
│   ├── tailwind-config.snippet.js
│   └── figma-styles.fig (Figma library)
├── 03_typography/
│   ├── type-tokens.json
│   ├── font-licensing-notes.md
│   └── font-files/ (.woff2, .otf if licensed)
├── 04_patterns/
│   ├── yantra-outline.svg
│   ├── lotus-border.svg
│   └── shankha-divider.svg
├── 05_photography/
│   ├── shoot-brief.md
│   ├── reference-deck.pdf
│   └── final-shots/ (post-pilot shoot)
├── 06_voice/
│   ├── tone-by-surface.md
│   ├── glossary-en.md
│   └── microcopy-library.md
└── 07_compliance/
    ├── trademark-status.md
    └── attribution-required.md
```

---

## 13 · Changelog

- **17 May 2026 — v1.0** First brand identity spec. Locked decisions per LK-08 (wordmark only, Latin/English). Recommended Tiempos Headline + alternates. Drafted voice/tone, sub-brand lockups, photography direction, pattern usage rules, asset library structure.
