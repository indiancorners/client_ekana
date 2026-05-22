# LANDING_WIREFRAME.md — EKANA · Landing Pages Wireframe + Copy

**Version**: v1.0
**Date**: 18 May 2026
**Owner**: Jatin Kumar (Monolith Studio)
**Status**: Draft — awaiting Jatin review before Next.js scaffold begins
**Source screens**: `PRODUCT.md §9.1` (L01–L07)
**Brand rules**: `BRAND.md` (voice, wordmark, tokens)
**Tokens**: `design-tokens.json` (all `--token` references below)

---

## 0 · How to Read This Doc

Each page has:
1. **Metadata** — route, `<title>`, meta description, primary goal
2. **ASCII wireframe** — layout skeleton, not pixel-accurate
3. **Section-by-section copy** — exact copy for every text block
4. **Design notes** — token refs, component specs, interaction rules

**Font note (OD-08 pending)**: Until wordmark font decision is made, scaffold uses `'Source Serif 4 Display', Georgia, serif` for display headings and wordmark. Swap to `'Tiempos Headline'` once license is purchased. Body text: `'Söhne', 'Inter', system-ui, sans-serif`.

**Copy status**: All copy is v1 draft. Jatin to review for tone + factual accuracy. Sections marked `[PLACEHOLDER]` require real data before launch.

**Legal pages (L07)**: Structure only. Actual legal copy deferred to OD-02 (legal counsel).

---

## 1 · Global Elements

### 1.1 Navigation

**Desktop (≥768px):**
```
┌────────────────────────────────────────────────────────────────────────┐
│  EKANA          For Devotees   For Temples   Pilot   About             │
│  [wordmark]                                          [Request access]  │
└────────────────────────────────────────────────────────────────────────┘
```

| Element | Spec |
|---|---|
| Logo | `EKANA` wordmark — Source Serif 4 Display Regular, 22px, `--ink`, left-aligned |
| Nav links | Söhne Regular 15px, `--ink-muted`, hover → `--ink`, 4px underline `--saffron-500` on hover |
| CTA pill | "Request access" — Söhne Medium 14px, `--paper` text, `--saffron-500` bg, 6px radius, 12px/24px padding |
| Background | `--paper` (#FAF6EE) |
| Height | 64px desktop, 56px mobile |
| Sticky | Yes — scrolls with page, subtle `--border-subtle` bottom border appears on scroll |

**Mobile (<768px):**
```
┌──────────────────────────────────┐
│  EKANA                    ≡      │
└──────────────────────────────────┘
```
- Hamburger `≡` opens full-screen drawer (slides in from right)
- Drawer: all nav links stacked vertically + "Request access" pill at bottom

---

### 1.2 Footer

```
┌────────────────────────────────────────────────────────────────────────┐
│                                                                        │
│  EKANA                  Product           Company         Legal        │
│  The operating layer    For Devotees       Pilot           Privacy     │
│  for India's temples.   For Temples        About           Terms       │
│                                            Contact         Refund      │
│  Built by Monolith                                         Compliance  │
│  Studio.                                                               │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│  © 2026 EKANA · Monolith Studio · hello@[domain]    [LinkedIn icon]   │
└────────────────────────────────────────────────────────────────────────┘
```

| Element | Spec |
|---|---|
| Background | `--paper-raised` (#FFFFFF) |
| Top border | 1px `--border-subtle` |
| Wordmark | Same as nav, 20px |
| Tagline | "The operating layer for India's temples." — Söhne Regular 14px `--ink-muted` |
| Attribution | "Built by Monolith Studio." — Söhne Regular 13px `--ink-muted` |
| Column headers | Söhne Medium 13px `--ink`, uppercase, 0.05em tracking |
| Links | Söhne Regular 14px `--ink-muted`, hover → `--ink` |
| Bottom bar | 13px `--ink-muted`, `--border-subtle` top |
| Social | LinkedIn only at MVP — small icon, `--ink-muted` |

---

## 2 · L01 — Home (/)

**Route**: `/`
**Title**: `EKANA — Temple infrastructure for India`
**Meta description**: `EKANA connects temples with their devotees and gives temple administrators the tools to run without friction. Piloting with ISKCON Ghaziabad, August 2026.`
**Primary goal**: Early-access signups (devotees + temple admins)
**Secondary goal**: Establish brand credibility and pilot story

### 2.1 Wireframe

```
┌────────────────────────────────────────────────────────────────────────┐
│ NAV                                                                    │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S1 · HERO                                                             │
│  ──────────────────────────────────────────────────────────────────── │
│  [Eyebrow pill: "Now piloting with ISKCON Ghaziabad"]                  │
│                                                                        │
│  THE OPERATING LAYER                                                   │
│  INDIA'S TEMPLES DESERVE.                                              │
│                                                                        │
│  Subheadline body copy                                                 │
│                                                                        │
│  [Request early access]     See how it works ↓                        │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  HERO IMAGE — 16:9 — candid ISKCON devotees / Aarti scene        │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S2 · PRODUCT REVEAL                                                   │
│  ──────────────────────────────────────────────────────────────────── │
│  Eyebrow · H2                                                          │
│                                                                        │
│  ┌──────────────────────────────┐  ┌──────────────────────────────┐   │
│  │ [Tag: For devotees]          │  │ [Tag: For temples]            │   │
│  │ H3 headline                  │  │ H3 headline                   │   │
│  │ Body copy                    │  │ Body copy                     │   │
│  │ [See DevoteConnect →]        │  │ [See MandirOS →]              │   │
│  │ [screen mockup placeholder]  │  │ [screen mockup placeholder]   │   │
│  └──────────────────────────────┘  └──────────────────────────────┘   │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S3 · PILOT TEASER                                                     │
│  ──────────────────────────────────────────────────────────────────── │
│  [Tag: Pilot]                                                          │
│  H2                                                                    │
│  Body copy                                   [Map pin / temple photo] │
│  [Read the pilot story →]                                              │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S4 · TRUST SIGNALS                                                    │
│  ──────────────────────────────────────────────────────────────────── │
│  5 lakh+          ₹2,000+ Cr          0                                │
│  temples          in annual           with a connected                 │
│  in India         donations           operating system                 │
│                                                                        │
│  [Transparency note — small]                                           │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S5 · EARLY ACCESS ─── bg: --ink (dark section)                        │
│  ──────────────────────────────────────────────────────────────────── │
│  H2                                                                    │
│  Subheadline                                                           │
│                                                                        │
│  [I'm a devotee]  [I run a temple]  ← toggle                          │
│                                                                        │
│  ┌────────────────────────────────────────────────────────────────┐   │
│  │  Name field      Phone field                                   │   │
│  │  [Request access]                                              │   │
│  │  Privacy note                                                  │   │
│  └────────────────────────────────────────────────────────────────┘   │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S6 · FOUNDER NOTE                                                     │
│  ──────────────────────────────────────────────────────────────────── │
│  [lotus divider]                                                       │
│  "Quote text" — Attribution                                            │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Section Copy + Design Notes

---

#### S1 · Hero

| Element | Copy |
|---|---|
| Eyebrow pill | "Now piloting with ISKCON Ghaziabad" |
| H1 line 1 | "The operating layer" |
| H1 line 2 | "India's temples deserve." |
| Subheadline | "EKANA connects temples with their devotees — and gives temple administrators the tools to run without friction." |
| CTA primary | "Request early access" |
| CTA secondary | "See how it works ↓" |
| Image alt text | "Devotees at Aarti, ISKCON Ghaziabad" |

**Design notes**:
- H1: Source Serif 4 Display, 72px/80px desktop · 40px/46px mobile, `--ink`, tracking `–0.02em`
- Line break on "India's temples deserve." is intentional — preserve on desktop
- Eyebrow pill: Söhne Regular 13px, `--saffron-700` text, `--saffron-100` bg, 4px radius, 8px/16px padding
- CTA primary: `--saffron-500` bg, `--paper` text, Söhne Medium 15px, 10px/24px padding, 6px radius
- CTA secondary: plain text link, `--ink-muted`, 15px, arrow → no underline at rest, underline on hover
- Hero image: full-width 16:9, `border-radius: 12px`, `--shadow-md`, warm-toned; `[PLACEHOLDER]` until post-EXT-01 photography

---

#### S2 · Product Reveal

| Element | Copy |
|---|---|
| Eyebrow | "One platform. Two products." |
| H2 | "Built for both sides of devotion." |

**Card 1 — DevoteConnect**

| Element | Copy |
|---|---|
| Tag | "For devotees" |
| H3 | "Find your temple. Follow its story." |
| Body | "Discover temples near you, register for events, offer your Seva, and stay connected with the community — all in one place." |
| CTA | "See DevoteConnect →" |

**Card 2 — MandirOS**

| Element | Copy |
|---|---|
| Tag | "For temples" |
| H3 | "Run your mandir with clarity." |
| Body | "Daily finance entry, monthly dashboards, event management, and role-gated access — so your team can focus on service, not spreadsheets." |
| CTA | "See MandirOS →" |

**Design notes**:
- Two-column grid, 24px gap, desktop. Single column stacked on mobile.
- Cards: `--paper-raised` bg, 1px `--border-subtle` border, 16px radius, 32px padding
- DevoteConnect tag: `--saffron-100` bg / `--saffron-700` text
- MandirOS tag: `--gold-50` bg / `--gold-700` text
- Screen mockup placeholders: 280×200px each, `--paper` fill, `--border-subtle` border, label in center
- Sub-brand lockup above each card headline per `BRAND.md §8`

---

#### S3 · Pilot Teaser

| Element | Copy |
|---|---|
| Tag | "Pilot" |
| H2 | "Starting in Ghaziabad." |
| Body | "EKANA's first 90-day pilot runs with ISKCON Ghaziabad — one of India's most active temple communities. We are testing every assumption before we scale." |
| CTA | "Read the pilot story →" |

**Design notes**:
- Background: `--paper` with 4% saffron tint overlay — subtle warm section break
- Two-column: copy left (~55%), visual right (~40%)
- Visual: SVG map of India with pin on Ghaziabad, `--ink-muted`, simple line style; OR placeholder for ISKCON exterior photo
- Body: Söhne Regular 17px, `--ink`, 1.6 line height

---

#### S4 · Trust Signals

| Stat | Number | Label |
|---|---|---|
| 1 | 5 lakh+ | temples in India |
| 2 | ₹2,000+ Cr | in annual donations across India |
| 3 | 0 | with a connected operating system — until now |

**Transparency note** (below stats, small type):
"These are industry estimates based on government and sector data. EKANA is validating every assumption through the Ghaziabad pilot."

**Design notes**:
- Three-column layout, 1px `--border-subtle` vertical dividers
- Numbers: Source Serif 4 Display, 56px, `--ink`
- Labels: Söhne Regular 16px, `--ink-muted`
- Transparency note: Söhne Regular 13px, `--ink-muted`, italic, centered, 16px top margin

---

#### S5 · Early Access (Primary Conversion)

| Element | Copy |
|---|---|
| H2 | "Be among the first." |
| Subheadline | "Whether you run a temple or visit one — tell us who you are and we will be in touch." |
| Toggle A | "I'm a devotee" |
| Toggle B | "I run a temple" |
| Privacy note | "No spam. No selling your number. Just EKANA updates when the pilot opens to your region." |

**Form fields — Devotee mode:**

| Field | Label | Type | Required |
|---|---|---|---|
| Name | "Your name" | text | yes |
| Phone | "Phone number" | tel | yes |
| Email | "Email address (optional)" | email | no |
| Submit | "Request access" | button | — |

**Form fields — Temple admin mode:**

| Field | Label | Type | Required |
|---|---|---|---|
| Name | "Your name" | text | yes |
| Temple | "Temple name" | text | yes |
| City | "City / State" | text | yes |
| Phone | "Phone number" | tel | yes |
| Submit | "Request access for my temple" | button | — |

**Design notes**:
- Background: `--ink` (#1D1B16) — full-width dark section
- Text: `--paper` (#FAF6EE)
- Toggle: pill-style, `--saffron-500` active fill, `--ink-muted` inactive; JS swaps form fields on toggle
- Form container: `--paper` bg within dark section, 24px padding, 12px radius, max-width 480px, centered
- Input labels: Söhne Medium 14px, `--ink`
- Input borders: `--border-default` 1px, 8px radius; focus: `--saffron-500` 2px ring
- Submit button: `--saffron-500` bg, `--paper` text, Söhne Medium 15px, full-width, 12px/20px padding
- Privacy note: Söhne Regular 13px, `--paper` at 60% opacity, centered below form

---

#### S6 · Founder Note

| Element | Copy |
|---|---|
| Quote | "I have watched temples manage their finances in notebooks, their events on WhatsApp, and their communities on faith alone. EKANA is the infrastructure layer they never had." |
| Attribution line 1 | "— Jatin Kumar" |
| Attribution line 2 | "Founder, Monolith Studio" |

**Design notes**:
- Background: `--paper`
- Max-width: 640px, centered
- Large `"` quotation mark: Source Serif 4 Display, 96px, `--gold-400`, positioned absolutely top-left
- Quote text: Source Serif 4 Display, 22px, `--ink`, 1.5 line height
- Attribution: Söhne Regular 15px, `--ink-muted`
- Lotus-line SVG divider (from `BRAND.md §11`) above section at 6% opacity
- Optional: 40×40px Jatin photo circle, `--border-subtle`, to left of attribution

---

## 3 · L02 — For Devotees (/devotees)

**Route**: `/devotees`
**Title**: `DevoteConnect — EKANA for devotees`
**Meta description**: `Discover temples, register for events, offer Seva, and connect with your community — DevoteConnect by EKANA.`
**Primary goal**: Waitlist signups from devotees
**Secondary goal**: Communicate product value and Seva Points clearly

### 3.1 Wireframe

```
┌────────────────────────────────────────────────────────────────────────┐
│ NAV                                                                    │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S1 · HERO                                                             │
│  EKANA / DevoteConnect [sub-brand lockup]                              │
│  H1                                      [Phone mockup placeholder]   │
│  Subheadline                                                           │
│  [Join the waitlist]                                                   │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S2 · FEATURES (4 cards, 2×2 desktop → 1 col mobile)                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐  │
│  │ [icon]       │ │ [icon]       │ │ [icon]       │ │ [icon]       │  │
│  │ Discover     │ │ Follow       │ │ Offer Seva   │ │ Connect      │  │
│  │ H3 · body    │ │ H3 · body    │ │ H3 · body    │ │ H3 · body    │  │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘  │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S3 · SEVA POINTS ─── bg: --saffron-50                                 │
│  H2 · Body · Clarification note          [Seva Points card mockup]    │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S4 · WAITLIST CTA ─── bg: --ink                                       │
│  H2 · Body · Form                                                      │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Section Copy + Design Notes

---

#### S1 · Hero

| Element | Copy |
|---|---|
| Sub-brand lockup | "EKANA / DevoteConnect" (stacked, per `BRAND.md §8`) |
| H1 | "Your temple, in your pocket." |
| Subheadline | "DevoteConnect brings every temple you love into one place — so you never miss an event, a Seva opportunity, or a moment of community." |
| CTA | "Join the waitlist" |
| Visual | Phone mockup — temple discovery screen, `[PLACEHOLDER]` |

**Design notes**: Two-column hero. Copy left. Phone mockup right, 300×600px frame, `--paper-raised` bg.

---

#### S2 · Features

**4 cards (2×2 desktop, 1 column mobile):**

| Card | Icon | H3 | Body |
|---|---|---|---|
| Discover | Map pin, line, 24px, `--saffron-500` | "Find temples near you." | "Search by location, tradition, or upcoming event. Verified listings. Accurate schedules." |
| Follow | Bell, line, 24px, `--saffron-500` | "Follow your temples." | "Aarti times. Festival updates. New events. Get notified when your temple posts — not when an algorithm decides." |
| Offer Seva | Offering hands, line, 24px, `--saffron-500` | "Offer your Seva." | "Contribute digitally. Every offering tracked, every receipt delivered. UPI-native, Razorpay-powered." |
| Connect | People/community, line, 24px, `--saffron-500` | "Join the community." | "Each temple has its own wall. Share Darshan photos, ask questions, and attend events together." |

**Design notes**: Cards `--paper-raised`, 1px `--border-subtle`, 16px radius, 28px padding. Icon top-left. H3: Söhne Medium 18px. Body: Söhne Regular 15px `--ink-muted`.

---

#### S3 · Seva Points

| Element | Copy |
|---|---|
| H2 | "Track your journey." |
| Body | "Every Seva you offer on DevoteConnect earns Seva Points — a record of your practice, not a game mechanic. Track your giving over time. Honor your intention." |
| Clarification note | "Seva Points are a record, not a currency. They cannot be redeemed and cannot be spent." |
| Visual | Seva Points card mockup, 320×200px, `[PLACEHOLDER]` |

**Design notes**: Background `--saffron-50`. Two-column: copy left, mockup right. Clarification note: Söhne Regular 13px, `--ink-muted`, italic. Non-negotiable copy — keeps it honest.

---

#### S4 · Waitlist CTA

| Element | Copy |
|---|---|
| H2 | "DevoteConnect launches with ISKCON Ghaziabad." |
| Body | "Pilot starts August 2026. Join the waitlist to get early access when we open to your city." |

**Form fields:**

| Field | Label | Required |
|---|---|---|
| Name | "Your name" | yes |
| Phone | "Phone number" | yes |
| City | "Your city" | yes |
| Submit | "Join waitlist" | — |

---

## 4 · L03 — For Temples (/temples)

**Route**: `/temples`
**Title**: `MandirOS — EKANA for temples`
**Meta description**: `Purpose-built temple management software. Finance, events, community, and dashboards — MandirOS by EKANA.`
**Primary goal**: Temple admin contact requests
**Secondary goal**: Establish MandirOS as a serious operational tool, not a vanity app

### 4.1 Wireframe

```
┌────────────────────────────────────────────────────────────────────────┐
│ NAV                                                                    │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S1 · HERO                                                             │
│  EKANA / MandirOS [sub-brand lockup]                                   │
│  H1                                    [Dashboard mockup placeholder] │
│  Subheadline                                                           │
│  [Request for my temple]                                               │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S2 · PAIN POINTS (honest)                                             │
│  H2                                                                    │
│  Statement 1 ─── left border --gold-400                               │
│  Statement 2 ─── left border --gold-400                               │
│  Statement 3 ─── left border --gold-400                               │
│  Closing line                                                          │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S3 · FEATURES (3+2 grid)                                              │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐                   │
│  │ Finance Entry│ │Monthly Dash  │ │Event Mgmt    │                   │
│  └──────────────┘ └──────────────┘ └──────────────┘                   │
│       ┌──────────────┐ ┌──────────────┐                               │
│       │ Community    │ │Role-Gated    │                               │
│       └──────────────┘ └──────────────┘                               │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S4 · PILOT METRICS (honest)                                           │
│  H2 · Intro · 2×2 metrics grid · Closing line                         │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S5 · CTA ─── bg: --ink                                                │
│  H2 · Body · Temple contact form                                       │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Section Copy + Design Notes

---

#### S1 · Hero

| Element | Copy |
|---|---|
| Sub-brand lockup | "EKANA / MandirOS" |
| H1 | "The admin tools your temple actually needs." |
| Subheadline | "MandirOS is a purpose-built operating system for temple management — finance, events, community, and reporting in one place. No spreadsheets. No WhatsApp chains." |
| CTA | "Request for my temple" |
| Visual | Dashboard mockup — MandirOS finance entry screen, `[PLACEHOLDER]` |

---

#### S2 · Pain Points

| Element | Copy |
|---|---|
| H2 | "Sound familiar?" |
| Statement 1 | "End-of-month finance reconciliation takes two volunteers and most of a Sunday." |
| Statement 2 | "Event registrations managed in a WhatsApp group nobody can find three months later." |
| Statement 3 | "The trust chairman asks for a monthly report. It takes four days to prepare." |
| Closing | "MandirOS is built around these three problems. Nothing more, nothing less at launch." |

**Design notes**: Statements in Source Serif 4 Display, 22px, `--ink`. Each is a block with 3px left border `--gold-400`, 16px left padding. Closing line: Söhne Regular 15px, `--ink-muted`, italic.

---

#### S3 · Features

**5 cards (3+2 layout desktop, 1 column mobile):**

| Card | H3 | Body |
|---|---|---|
| Finance Entry | "Every rupee, where it belongs." | "Categorised daily income and expense entry. Bhog. Dakshina. Aarti collection. Donations. Each line item assigned, dated, and saved." |
| Monthly Dashboards | "One-click monthly report." | "End-of-month summaries, export-ready PDFs, and CSV exports for your accountant — generated automatically from your daily entries." |
| Event Management | "Events, without the WhatsApp group." | "Create events, open registrations, send confirmations via email and SMS. The full cycle, without five separate tools." |
| Community Wall | "Your temple's official channel." | "Post updates. Share announcements. Moderate responses. One place your community knows to look." |
| Role-Gated Access | "The right people see the right things." | "Trustees see the full picture. Volunteers see their section. No shared spreadsheet passwords. No accidental deletes." |

---

#### S4 · Pilot Metrics

| Element | Copy |
|---|---|
| H2 | "What we are trying to prove." |
| Intro | "We will not claim efficiency numbers we have not measured. Here is what we are tracking in the ISKCON Ghaziabad pilot:" |
| Closing | "Results published after the 90-day pilot. No earlier." |

**4 metrics (2×2 card grid):**

| Metric | Description |
|---|---|
| Admin time saved | Hours per month on finance reconciliation and reporting — before vs. after |
| Daily entry rate | % of daily finance entries completed within 24 hours of transaction |
| Event completion | % of event registration cycles completed without WhatsApp fallback |
| Admin satisfaction | NPS-equivalent score at 30, 60, and 90 days |

**Design notes**: Background `--paper-warm`. Metric cards: `--paper-raised`, `--border-subtle`, 12px radius. "No earlier." is intentionally prominent — it is the trust signal.

---

#### S5 · CTA

| Element | Copy |
|---|---|
| H2 | "Interested in piloting MandirOS at your temple?" |
| Body | "We are onboarding 3–5 temple partners after the Ghaziabad pilot. Tell us about your temple and we will be in touch." |

**Form fields:**

| Field | Label | Required |
|---|---|---|
| Name | "Your name" | yes |
| Role | "Your role at the temple" | yes |
| Temple | "Temple name" | yes |
| City | "City / State" | yes |
| Phone | "Phone number" | yes |
| Submit | "Request access for my temple" | — |

---

## 5 · L04 — Pilot: ISKCON Ghaziabad (/pilot)

**Route**: `/pilot`
**Title**: `EKANA Pilot — ISKCON Ghaziabad, August 2026`
**Meta description**: `EKANA's 90-day pilot with ISKCON Ghaziabad. What we're testing, how we're measuring it, and what we'll publish.`
**Primary goal**: Build credibility with future temple partners and press
**Secondary goal**: Pilot report email signups

### 5.1 Wireframe

```
┌────────────────────────────────────────────────────────────────────────┐
│ NAV                                                                    │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S1 · HERO                                                             │
│  [Tag: Pilot — August 2026]                                            │
│  H1 (three-line, dramatic)                                             │
│  Body                                                                  │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S2 · THE PARTNER                                                      │
│  H2 · Body [PLACEHOLDER]             [Temple exterior photo]          │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S3 · WHAT WE'RE TESTING (two columns)                                 │
│  ┌──────────────────────────┐  ┌──────────────────────────┐           │
│  │ DevoteConnect            │  │ MandirOS                 │           │
│  │ • bullet list            │  │ • bullet list            │           │
│  └──────────────────────────┘  └──────────────────────────┘           │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S4 · TIMELINE (3-node horizontal)                                     │
│  ○─────────────●─────────────○                                         │
│  Setup       Active       Review                                       │
│  Wks 1–2    Wks 3–10     Wks 11–12                                     │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S5 · FOLLOW THE PILOT                                                 │
│  H2 · Body · Email field + [Send me the report]                        │
│  Secondary link → /temples                                             │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

### 5.2 Section Copy + Design Notes

---

#### S1 · Hero

| Element | Copy |
|---|---|
| Tag | "Pilot — August 2026" |
| H1 line 1 | "90 days." |
| H1 line 2 | "One temple." |
| H1 line 3 | "Everything on the line." |
| Body | "EKANA's first pilot runs with ISKCON Ghaziabad — one of India's most active temple communities. We are testing every feature, measuring every claim, and publishing what we learn." |

**Design notes**: Three-line H1 is intentional — staggered line lengths create visual rhythm. Each line is a standalone statement.

---

#### S2 · The Partner

| Element | Copy |
|---|---|
| H2 | "The partner." |
| Body | `[PLACEHOLDER — Replace with ISKCON Ghaziabad description post-EXT-01 MoU. Suggested structure: "ISKCON Ghaziabad is home to [X] registered devotees and receives [Y] weekly visitors. Its annual Seva program distributes Prasad to [Z] people per year." Source stats from temple administration.]` |

---

#### S3 · What We're Testing

**DevoteConnect column:**
- Temple discovery and profile verification
- Event registration (Janmashtami 2026 as first live event target)
- First live donation processed via Razorpay UPI
- Community wall engagement rate
- Devotee retention at 30 and 60 days

**MandirOS column:**
- Daily finance entry adoption rate
- First automated monthly report generation
- Event management — end-to-end, one full event
- Role access setup for three admin roles
- Admin satisfaction at 30, 60, and 90 days

---

#### S4 · Timeline

| Phase | Label | Weeks | Description |
|---|---|---|---|
| 1 | Setup | 1–2 | Accounts created, data migrated, admin team trained |
| 2 | Active pilot | 3–10 | Both products running. Daily check-ins. Bugs fixed in real-time. |
| 3 | Review + report | 11–12 | Metrics compiled. Findings published. Phase 2 partner list opens. |

**Design notes**: Three-node horizontal timeline. Nodes: 16px circles, `--border-subtle`. Active node (Phase 2 when live): `--saffron-500` fill. Connector: 2px `--border-subtle` line. Phase label above node, description below. Stacks vertically on mobile.

---

#### S5 · Follow the Pilot

| Element | Copy |
|---|---|
| H2 | "Follow the pilot." |
| Body | "We are publishing findings monthly during the pilot. Sign up to receive the full report when it is done." |
| Form | Email field + "Send me the report" button |
| Secondary | "Want to pilot at your temple? Get in touch →" (links to /temples) |

---

## 6 · L05 — About (/about)

**Route**: `/about`
**Title**: `About EKANA — Monolith Studio`
**Meta description**: `EKANA is built by Monolith Studio. Who we are, why we're building this, and what we believe about temple infrastructure in India.`
**Primary goal**: Establish founder credibility and product thesis
**Secondary goal**: Route press / enterprise contacts to /contact

### 6.1 Wireframe

```
┌────────────────────────────────────────────────────────────────────────┐
│ NAV                                                                    │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S1 · HERO                                                             │
│  H1                                                                    │
│  Subheadline                                                           │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S2 · FOUNDER                                                          │
│  [Photo circle]  Name · Title                                          │
│                  Bio paragraph                                         │
│                  Pull-quote                                            │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S3 · THESIS                                                           │
│  H2 · Para 1 · Para 2                                                  │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S4 · ABOUT MONOLITH STUDIO                                            │
│  H2 · Body · [studio link]                                             │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

### 6.2 Section Copy + Design Notes

---

#### S1 · Hero

| Element | Copy |
|---|---|
| H1 | "Built by one person. Designed for many." |
| Subheadline | "EKANA is a Monolith Studio product. We design and build infrastructure for industries that have been underserved by technology." |

---

#### S2 · Founder

| Element | Copy |
|---|---|
| Name | "Jatin Kumar" |
| Title | "Founder, Monolith Studio" |
| Bio | "Lead product and game designer with 9+ years across real-money gaming, healthcare technology, and now devotional infrastructure. Previously at PokerBaazi (World Poker Tour) and Redcliffe Labs." |
| Quote | `"I come from industries where every feature either retains a user or loses one. That discipline belongs in temple technology."` |

**Design notes**: Photo 120×120px circle, `--border-subtle`, optional at launch. Quote is pull-quote styled below bio: Source Serif 4 Display, 20px, `--ink`, `--gold-400` quotation marks.

---

#### S3 · Thesis

| Element | Copy |
|---|---|
| H2 | "Why temples." |
| Para 1 | "India has 5 lakh+ active temples. Most are run by volunteers — dedicated people with notebooks, WhatsApp, and Excel sheets. The tools were not built for the scale of devotion they serve." |
| Para 2 | "EKANA is not a prayer app. It is an operating system — the quiet layer that lets temples and devotees do their actual work without friction. We are starting with one temple, in Ghaziabad, in August 2026." |

---

#### S4 · About Monolith Studio

| Element | Copy |
|---|---|
| H2 | "About Monolith Studio." |
| Body | "Monolith Studio is a design and product studio. We take on 3–5 projects per year. EKANA is our first owned product." |
| Link | `[monolithstudio.co →]` — `[PLACEHOLDER URL]` |

---

## 7 · L06 — Contact (/contact)

**Route**: `/contact`
**Title**: `Contact EKANA`
**Meta description**: `Get in touch with EKANA — for devotees, temple administrators, press, and investors.`
**Primary goal**: Route inbound contacts to the right channel efficiently
**Design principle**: No single catch-all form — respect that different people have different intents

### 7.1 Wireframe

```
┌────────────────────────────────────────────────────────────────────────┐
│ NAV                                                                    │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S1 · HEADER                                                           │
│  H1                                                                    │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  S2 · CHANNELS (3 cards + general contact below)                       │
│  ┌───────────────────┐ ┌───────────────────┐ ┌───────────────────┐    │
│  │ Request access    │ │ Press / Media      │ │ Investors /       │    │
│  │                   │ │                    │ │ Partners          │    │
│  │ → /              │ │ press@[domain]     │ │ jatin@[domain]    │    │
│  └───────────────────┘ └───────────────────┘ └───────────────────┘    │
│                                                                        │
│  General: hello@[domain] · WhatsApp: [number] (async, not instant)    │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

### 7.2 Section Copy + Design Notes

---

#### S1 · Header

| Element | Copy |
|---|---|
| H1 | "Get in touch." |

---

#### S2 · Channels

**Card 1 — Devotees + Temple admins:**

| Element | Copy |
|---|---|
| H3 | "Request access" |
| Body | "For devotees and temple administrators — use the access request form on the home page." |
| Link | "Go to home page →" (links to /#early-access) |

**Card 2 — Press:**

| Element | Copy |
|---|---|
| H3 | "Press and media" |
| Body | "Email us for press inquiries. A press kit is available on request." |
| Email | `press@[domain]` — `[PLACEHOLDER — replace when domain is set]` |

**Card 3 — Investors + Partners:**

| Element | Copy |
|---|---|
| H3 | "Investors and partners" |
| Body | "Context helps. Please include what you are working on and why EKANA is relevant." |
| Email | `jatin@[domain]` — `[PLACEHOLDER]` |

**General contact (below card row):**

| Label | Value |
|---|---|
| Email | `hello@[domain]` |
| WhatsApp | `[number]` — "Async, not instant." |

---

## 8 · L07 — Legal Pages (/legal/*)

**Routes**: `/legal/privacy`, `/legal/terms`, `/legal/refund`, `/legal/compliance`
**Title pattern**: `[Page name] — EKANA`
**Primary goal**: Satisfy Razorpay onboarding (EXT-02) and India DPDPA requirements
**Content status**: Structure only — legal copy deferred to OD-02 (legal counsel)

### 8.1 Shared Template Wireframe

```
┌────────────────────────────────────────────────────────────────────────┐
│ NAV                                                                    │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  H1 [Page title]                                                       │
│  Last updated: [Date]                                                  │
│                                                                        │
├──────────────┬─────────────────────────────────────────────────────────┤
│              │                                                         │
│  SIDEBAR     │  MAIN CONTENT                                           │
│  (sticky,    │                                                         │
│  desktop)    │  H2: Section heading                                    │
│              │  Body paragraph                                         │
│  ─ Privacy   │                                                         │
│  ─ Terms     │  H2: Section heading                                    │
│  ─ Refund    │  Body paragraph                                         │
│  ─ Compliance│                                                         │
│              │  ...                                                    │
│              │                                                         │
└──────────────┴─────────────────────────────────────────────────────────┘
│ FOOTER                                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

### 8.2 Page Structure

| Page | Route | Required sections | Razorpay / legal requirement |
|---|---|---|---|
| Privacy Policy | `/legal/privacy` | What we collect · How we use it · Who we share it with · Your rights · Cookies · Contact | Yes — Razorpay, DPDPA |
| Terms of Service | `/legal/terms` | Acceptance · Use of service · Payments · Prohibited conduct · Termination · Governing law (India) | Yes — Razorpay |
| Refund Policy | `/legal/refund` | Scope (donations only, no products) · Cancellation window · How to request · Processing time | Yes — mandatory for Razorpay payment processing |
| Compliance | `/legal/compliance` | 80G donation receipt process · Data residency (India, Supabase ap-south-1) · DPDPA compliance note · Grievance officer name + contact | Yes — DPDPA India |

**Design notes**:
- Background: `--paper`, text: `--ink`, max content width: 720px
- Sidebar collapses to horizontal tab strip on mobile
- `Last updated` date must be accurate before publish
- Plain English only — no legalese-as-shield per `BRAND.md §9`
- Grievance officer name and contact: `[PLACEHOLDER — insert real name + email before launch, required for DPDPA India]`

---

## 9 · Developer Notes

### Routing (Next.js App Router)

```
apps/web/
├── app/
│   ├── page.tsx                  → L01 Home (/)
│   ├── devotees/
│   │   └── page.tsx              → L02 /devotees
│   ├── temples/
│   │   └── page.tsx              → L03 /temples
│   ├── pilot/
│   │   └── page.tsx              → L04 /pilot
│   ├── about/
│   │   └── page.tsx              → L05 /about
│   ├── contact/
│   │   └── page.tsx              → L06 /contact
│   └── legal/
│       ├── privacy/page.tsx      → L07a
│       ├── terms/page.tsx        → L07b
│       ├── refund/page.tsx       → L07c
│       └── compliance/page.tsx   → L07d
├── components/
│   ├── Nav.tsx                   → Global nav (§1.1)
│   ├── Footer.tsx                → Global footer (§1.2)
│   ├── WaitlistForm.tsx          → Reused in L01/L02/L03
│   ├── LegalSidebar.tsx          → Shared L07 sidebar
│   └── TimelineBlock.tsx         → L04 timeline
```

### Supabase tables (scaffold in #5b)

```sql
-- Waitlist signups (L01 / L02 / L03 forms)
create table waitlist (
  id          uuid        default gen_random_uuid() primary key,
  name        text        not null,
  phone       text        not null,
  email       text,
  role        text        not null check (role in ('devotee', 'temple_admin')),
  temple_name text,
  city        text,
  created_at  timestamptz default now()
);

-- Pilot report signups (L04)
create table pilot_subscribers (
  id         uuid        default gen_random_uuid() primary key,
  email      text        not null unique,
  created_at timestamptz default now()
);
```

### Key token references

Verify exact hex values against `design-tokens.json` `$value` fields before scaffold.

| Token | Purpose |
|---|---|
| `--paper` | Main page background |
| `--paper-raised` | Cards, nav background |
| `--ink` | Primary text + dark section bg |
| `--ink-muted` | Secondary text, icons |
| `--saffron-500` | Primary CTA bg, active toggle |
| `--saffron-100` / `--saffron-700` | Tag pills — devotee |
| `--gold-50` / `--gold-700` | Tag pills — temple; accent borders |
| `--gold-400` | Quotation marks, logo accents |
| `--border-subtle` | Card borders, dividers |
| `--shadow-md` | Hero image, card hover |

### Placeholder log — must replace before launch

| Item | Location | Unblocked by |
|---|---|---|
| Hero photography (candid ISKCON) | L01 S1 | EXT-01 — MoU signed → commission shoot |
| ISKCON Ghaziabad partner stats | L04 S2 | EXT-01 — get from temple admin |
| All `@[domain]` email addresses | L06, Footer | OD-04 — domain purchase |
| WhatsApp number | L06 | Jatin to add |
| Legal copy (all 4 pages) | L07 | OD-02 — legal counsel |
| Grievance officer name + email | L07 compliance | OD-02 — required for DPDPA India |
| Studio website link | L05 S4 | When studio site is live |

---

## 10 · Changelog

- **18 May 2026 — v1.0** Initial full wireframe + copy for L01–L07. Per LK-10 (B-form: doc before scaffold). All placeholders logged in §9. Awaiting Jatin review.
