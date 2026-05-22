# PRODUCT.md — EKANA

**Version**: v2.0 (Detailed PRD)
**Date**: 17 May 2026
**Owner**: Jatin Kumar (Monolith Studio)
**Status**: Spec — pre-build, pre-pilot
**Pilot anchor**: ISKCON Ghaziabad, 90-day pilot, target start Aug 2026
**Source doc**: `EKANA PRD v1.pdf` (May 2026) — this doc supersedes and extends it
**Confidential** — Not for external distribution without consent

---

## 0 · Document Map

1. North star + scale signal
2. Problem space — three crises
3. User archetypes — JTBD + persona detail
4. Product architecture — two products + shared layer
5. Auth + role matrix
6. Data model — entities + relationships
7. MVP scope — P0/P1/Out
8. Core flows — devotee, admin, org, donation
9. Screen inventory — DevoteConnect / MandirOS / Landing
10. MandirOS — finance layer detail
11. Seva engine — gamification spec + Octalysis map
12. Design system & guidelines
13. Tech stack — with rationale
14. API surface + third-party integrations
15. Compliance, legal, data sovereignty
16. Analytics + instrumentation
17. Performance + accessibility budgets
18. Edge cases + error states
19. Phased roadmap
20. Success metrics + anti-metrics
21. Open decisions
22. Glossary
23. Changelog

---

## 1 · North Star

> **"Every Hindu devotee in India has a single platform to discover, connect with, and contribute to their temples — while every temple trust has a centralised system to manage operations, finances, and community at scale."**

### Scale signal

| Location | Monthly temple inflow | Current digitisation |
|---|---|---|
| Ghaziabad (single ISKCON temple) | ~₹5 Cr | ~0% (paper/Excel) |
| Delhi (city estimate) | ₹25–30 Cr/month | ~0% |
| ISKCON India network | 100+ temples | No central system |
| India total estimate | 5–10 lakh temples | < 1% structured digital |

### What Ekana is, in one line

One platform. Two products. One shared data layer.

- **DevoteConnect** — public-facing spiritual social network (Web + PWA, mobile native in Phase 2)
- **MandirOS** — internal-facing temple operating system (Web admin)
- **Temple Data Repository** — verified, structured database of Indian temples (foundation, feeds both)

### Strategic posture

- India-first. ISKCON-pilot. Built to expand globally (ISKCON has 600+ temples worldwide).
- Web-first MVP. Native mobile is Phase 2 — PWA covers mobile devotee usage in Phase 1.
- Free for devotees forever. Monetisation lives on the temple side (SaaS license + transaction cut + marketplace).
- Trust > speed. Every shipped feature must be auditable, low-friction, and respectful of devotional context.

---

## 2 · Problem Space

Three parallel crises Ekana solves simultaneously.

### Problem 1 — Financial Opacity at Scale

India's temple ecosystem handles hundreds of crores monthly — donations, prasad sales, accommodation, events, deity services. Every rupee is tracked in physical registers, local Excel, or not at all.

- → No central financial dashboard
- → No audit trail or transaction log
- → No category breakdown by revenue type
- → No projection or budgeting capability
- → No cross-temple visibility for org heads
- → No 80G / FCRA-ready reporting pipeline

### Problem 2 — Devotee Disconnection

130 crore Hindus have no single platform to discover temples, attend events, track their spiritual journey, or connect with other devotees. Community is fragmented across WhatsApp groups, Facebook pages, and word of mouth.

- → No temple discovery platform
- → No event registry or registration flow
- → No devotee identity or seva history
- → No community platform
- → No personalised festival/darshan calendar
- → No shared spiritual identity ledger

### Problem 3 — No Central Data Repository

Temple data (location, timings, deities, events, contacts) is scattered across individual websites, Google Maps, and local knowledge. No centralised, verified repository exists for India's estimated 5–10 lakh temples.

- → No structured temple database
- → No verified listings
- → No event schema
- → Data lives locally with each temple

### Solution wedge

Build the data repository as a side-effect of solving Problems 1 + 2. Temple admins enter data into MandirOS to manage their own ops → that data hydrates DevoteConnect. Devotees verify and enrich via community contributions. Repository becomes the moat.

---

## 3 · User Archetypes

Three users. Two products. One identity system that branches by role.

### A. Devotee — *Public User*

> Hindu individual, 25–55, any city, any level of religious engagement.

**Tech baseline**: Smartphone (Android-majority), tier-2/3 networks, WhatsApp-fluent, low patience for forms.

**Persona — Anjali, 34, Ghaziabad**
- Software professional, married, two kids
- Visits ISKCON 2–3× monthly with family
- Receives event info via WhatsApp forwards (often misses dates)
- Donates ₹500–5,000 occasionally, no record kept
- Wants: a clear calendar, a way to RSVP, a record of her contributions for tax + memory

**Jobs to be done**
- Find temples near me / on travel
- Know when events are happening + register
- Track my spiritual journey (seva, donations, attendance)
- Connect with co-devotees without WhatsApp noise
- Get a personalised daily devotional rhythm (shloka, festivals, reminders)

**Wins** ✓
- Spiritual identity + seva record
- Community belonging
- Frictionless access to events
- Digital seva history (shareable, downloadable)
- 80G receipts auto-generated post-donation (Phase 2)

**Pains** ✕
- WhatsApp chaos for updates
- No reliable festival/darshan timing source
- No record of past donations
- Disconnected from temple between visits

---

### B. Temple Admin — *Internal Power User*

> Dedicated temple staff. Technically moderate. Currently manages ops in Excel or paper registers.

**Tech baseline**: Desktop/laptop (most), mid-range Windows machine, weak typing speed, deep domain knowledge.

**Persona — Pandit Sharma, 52, ISKCON Ghaziabad treasurer**
- Manages daily donations, prasad sales, event fees
- Maintains a paper hundi register + Excel sheet
- Reconciles monthly with senior priest
- Risk-averse, distrusts opaque software
- Wants: less duplicate entry, clear monthly reports, audit-ready records

**Jobs to be done**
- Log daily donations and expenses by category
- Track revenue vs budget
- Manage event registrations and attendee lists
- Generate monthly reports for temple trust + ISKCON HQ
- Manage temple profile (timings, photos, deities, events) on the public side

**Wins** ✓
- Replaces Excel chaos with real-time system
- Audit-ready records
- Reduced manual reconciliation
- Budget visibility
- Single source for both internal + public-facing data

**Pains** ✕
- No centralised system
- Manual reconciliation daily
- No budget projection
- Trust has zero visibility into day-to-day

**Trust requirement**: needs to feel safer than Excel from day 1 — never lose data, instant export, no judgement on entries.

---

### C. ISKCON Org Head — *Org-Level Admin*

> Senior ISKCON organiser with visibility across 100+ temples. Business operations role.

**Tech baseline**: Comfortable with dashboards (uses Tally, basic BI). Time-poor. Reads PDFs, signs cheques.

**Persona — Govindji Das, 48, ISKCON India ops lead**
- Oversees finances + reporting across 30+ temples
- Currently relies on monthly emailed PDFs from each temple
- No way to compare performance
- Wants cross-temple visibility, anomaly detection, approval workflow

**Jobs to be done**
- View cross-temple financial dashboard
- Compare temple performance (revenue, expense ratios, growth)
- Approve large expenditures (Phase 2)
- Run org-level reports for trust meetings + audits
- Identify under-performing or anomalous temples

**Wins** ✓
- First-ever cross-temple visibility
- Accountability layer
- Data for fundraising and resource allocation decisions
- Audit trail across the network

**Pains** ✕
- Zero central visibility today
- Relies on manual reports of varying quality
- No audit capability across network
- Cannot react in real time

---

## 4 · Product Architecture

### 4.1 Two products, one shared layer

```
┌─────────────────────────────────────────────────────────────┐
│                      EKANA PLATFORM                          │
├─────────────────────────────┬───────────────────────────────┤
│   DevoteConnect             │   MandirOS                    │
│   (B2C · Web + PWA)         │   (B2B · Web Admin)           │
│                             │                               │
│   • Devotee identity        │   • Temple admin identity     │
│   • Temple discovery        │   • Finance entry             │
│   • Event registration      │   • Monthly dashboards        │
│   • Community wall          │   • Event creation            │
│   • Seva Points + level     │   • Role-gated org views      │
│   • Donations (Razorpay)    │   • Temple profile mgmt       │
└─────────────────────────────┴───────────────────────────────┘
              │                            │
              └────────────┬───────────────┘
                           ▼
        ┌─────────────────────────────────────┐
        │   TEMPLE DATA REPOSITORY            │
        │   (Foundation — feeds both)         │
        │                                     │
        │   • Verified temple profiles        │
        │   • Event schema                    │
        │   • Deity / festival ontology       │
        │   • Geo + admin metadata            │
        └─────────────────────────────────────┘
                           │
                           ▼
        ┌─────────────────────────────────────┐
        │   SHARED INFRASTRUCTURE             │
        │                                     │
        │   • Auth (OTP) + sessions           │
        │   • Postgres (Supabase, ap-south-1) │
        │   • Storage (images, exports)       │
        │   • Notifications (SMS, in-app)     │
        │   • Analytics (PostHog)             │
        └─────────────────────────────────────┘
```

### 4.2 Domain boundaries

| Domain | Owns | Visible to |
|---|---|---|
| **Identity** | Auth, profiles, roles | All |
| **Temple Repository** | Temple profiles, deities, hours | Public read, admin write |
| **Events** | Event lifecycle, registrations | Public read, admin write |
| **Finance** | Income, expenses, categories, ledger | Admin + Org Head only |
| **Community** | Wall posts, comments, reactions | Public, temple-scoped |
| **Seva Engine** | Points, levels, badges, streaks | Devotee-owned, public profile |
| **Donations** | Razorpay link, receipts, history | Devotee + receiving temple admin |
| **Org** | Cross-temple aggregations, approvals | Org Head only |

### 4.3 Multi-tenancy posture

- **Single Postgres, row-level security (RLS) on `temple_id`** for finance + ops data
- Temple admins scoped to their own `temple_id` only
- ISKCON Org Heads scoped to their network (`org_id` → list of `temple_id`s)
- EKANA platform admin role for super-admin (data integrity, dispute resolution)

---

## 5 · Auth + Role Matrix

### 5.1 Auth methods

| User type | Method | MFA |
|---|---|---|
| Devotee | Phone OTP (India numbers only at MVP) | OTP itself |
| Temple Admin | Phone OTP + invite code from EKANA | OTP + email confirm at first login |
| Org Head | Phone OTP + invite code from EKANA + verified by platform admin | OTP + email confirm |
| Platform Admin (EKANA staff) | Email + password + TOTP | TOTP mandatory |

### 5.2 Role matrix

| Capability | Devotee | Data Entry Admin | Temple Manager | Org Head | Platform Admin |
|---|---|---|---|---|---|
| Browse temple listings | ✓ | ✓ | ✓ | ✓ | ✓ |
| Register for events | ✓ | — | — | — | — |
| Post on community wall | ✓ | — | — | — | — |
| Make donations | ✓ | — | — | — | — |
| Earn Seva Points | ✓ | — | — | — | — |
| Enter daily finance | — | ✓ (own temple) | ✓ (own temple) | — | — |
| View weekly summary | — | ✓ (own) | ✓ (own) | ✓ (network) | ✓ |
| View monthly dashboard | — | — | ✓ (own) | ✓ (network) | ✓ |
| Approve large expenses (P2) | — | — | — | ✓ | ✓ |
| Create events | — | ✓ (own) | ✓ (own) | — | — |
| Edit temple profile | — | — | ✓ (own) | — | ✓ |
| Cross-temple compare | — | — | — | ✓ | ✓ |
| Export transaction log | — | — | ✓ (own) | ✓ (network) | ✓ |
| Audit log read | — | — | — | ✓ | ✓ |
| Manage roles + invites | — | — | ✓ (own temple staff) | ✓ (network) | ✓ |

### 5.3 Session policy

- Devotee: 30-day refresh token, re-OTP every 90 days
- Admin: 14-day refresh, re-OTP every 30 days
- Org Head: 7-day refresh, re-OTP every 14 days
- Platform Admin: 24h refresh, TOTP every login

---

## 6 · Data Model

### 6.1 Core entities (MVP scope)

```
User
  ├── id (uuid, pk)
  ├── phone (unique, +91…)
  ├── full_name
  ├── city
  ├── primary_deity_pref (enum, nullable)
  ├── profile_photo_url
  ├── role (enum: devotee | data_entry | temple_manager | org_head | platform_admin)
  ├── org_id (fk → Org, nullable)
  ├── temple_id (fk → Temple, nullable; for staff only)
  ├── created_at
  └── last_login_at

Org
  ├── id (uuid, pk)
  ├── name (e.g., "ISKCON India")
  ├── parent_org_id (nullable, fk → Org for global ISKCON later)
  └── created_at

Temple
  ├── id (uuid, pk)
  ├── org_id (fk → Org, nullable)
  ├── name
  ├── slug (unique, URL-safe)
  ├── description (md)
  ├── primary_deity
  ├── secondary_deities (array)
  ├── address (json: line1, line2, city, state, pincode, country)
  ├── geo (postgis point: lat, lng)
  ├── timings (json: { mon-sun: { open, close, aarti_times[] } })
  ├── photos (array of storage urls)
  ├── contact (json: phone, email, website)
  ├── verified (bool)
  ├── created_at
  └── updated_at

Event
  ├── id (uuid, pk)
  ├── temple_id (fk → Temple)
  ├── title
  ├── description (md)
  ├── deity_association (nullable)
  ├── date_start (timestamptz)
  ├── date_end (timestamptz)
  ├── timezone (default Asia/Kolkata)
  ├── capacity (int, nullable for unlimited)
  ├── price_paise (int, 0 = free)
  ├── image_url
  ├── status (enum: draft | published | cancelled | completed)
  ├── created_by (fk → User)
  ├── created_at
  └── updated_at

EventRegistration
  ├── id (uuid, pk)
  ├── event_id (fk → Event)
  ├── user_id (fk → User)
  ├── seats_booked (int, default 1)
  ├── total_paid_paise (int, 0 = free)
  ├── razorpay_payment_id (nullable)
  ├── status (enum: registered | cancelled | attended | no_show)
  ├── seva_points_awarded (int)
  └── created_at

FinanceEntry
  ├── id (uuid, pk)
  ├── temple_id (fk → Temple)
  ├── type (enum: income | expense)
  ├── category (enum, see §10 categories)
  ├── amount_paise (int)
  ├── currency (default INR)
  ├── note (text, nullable)
  ├── entry_date (date)
  ├── entered_by (fk → User)
  ├── created_at (timestamptz)
  └── archived_at (nullable, soft-delete)

Donation
  ├── id (uuid, pk)
  ├── temple_id (fk → Temple)
  ├── user_id (fk → User)
  ├── amount_paise (int)
  ├── razorpay_payment_id
  ├── razorpay_order_id
  ├── status (enum: created | authorized | captured | failed | refunded)
  ├── purpose (enum: general | event | seva_specific | deity_service, default general)
  ├── pan (nullable, for 80G threshold)
  ├── receipt_url (nullable, generated post-capture)
  ├── seva_points_awarded (int)
  └── created_at

CommunityPost
  ├── id (uuid, pk)
  ├── temple_id (fk → Temple)
  ├── user_id (fk → User)
  ├── body (text, max 1000)
  ├── image_urls (array, max 4)
  ├── kind (enum: devotee_post | admin_announcement | daily_schedule)
  ├── visibility (enum: public | followers_only)
  ├── reaction_count (int, denormalised)
  ├── comment_count (int, denormalised)
  ├── created_at
  └── archived_at (nullable)

CommunityComment
  ├── id (uuid, pk)
  ├── post_id (fk → CommunityPost)
  ├── user_id (fk → User)
  ├── body (text, max 500)
  └── created_at

Reaction
  ├── id (uuid, pk)
  ├── post_id (fk → CommunityPost, nullable)
  ├── comment_id (fk → CommunityComment, nullable)
  ├── user_id (fk → User)
  ├── kind (enum: pranam | jai | bhakti — limited devotional set)
  └── created_at

TempleFollow
  ├── user_id (fk → User)
  ├── temple_id (fk → Temple)
  ├── created_at
  └── PK (user_id, temple_id)

SevaLedger
  ├── id (uuid, pk)
  ├── user_id (fk → User)
  ├── action (enum: donation | event_register | event_attend | wall_post | share | streak | mystery | new_temple | referral)
  ├── points (int)
  ├── reference_id (uuid, polymorphic — donation/event/post id)
  ├── created_at
  └── INDEX (user_id, created_at desc)

DevoteeProfile (extension of User)
  ├── user_id (pk, fk → User)
  ├── total_seva_points (int, denormalised)
  ├── level (enum: shishya | sadhak | sevak | bhakt | mahabhakt)
  ├── streak_days (int)
  ├── last_active_at
  ├── badges (jsonb, array of badge ids)
  └── monthly_seva_goal (int, nullable)

AuditLog
  ├── id (uuid, pk)
  ├── actor_user_id (fk → User)
  ├── temple_id (fk → Temple, nullable)
  ├── action (text — e.g., "finance.entry.created")
  ├── resource_type (text)
  ├── resource_id (uuid)
  ├── diff (jsonb, before/after)
  ├── ip_address (inet)
  ├── user_agent (text)
  └── created_at
```

### 6.2 Phase 2 entities (sketched, not built in MVP)

- `Notification` (in-app + SMS queue)
- `Approval` (large expense approval workflow)
- `Budget` (monthly budget targets per category)
- `Receipt80G` (auto-generated 80G receipt PDF)
- `RefundLedger`
- `PrasadBadge`
- `MysteryChallenge`
- `LeaderboardSnapshot`

### 6.3 Key indexes & RLS

- `finance_entry` RLS: `temple_id = current_user.temple_id` OR `current_user.org_id matches temple.org_id` (org head read-only)
- `event` table: public read, admin write scoped by `temple_id`
- `donation`: read = donor + receiving temple admins
- `community_post`: public read if `visibility = public`, else followers only
- All `*_at` timestamps in `timestamptz`, default `now()` at DB level

---

## 7 · MVP Scope

### 7.1 In-scope — MVP (Phase 1, ship in 8–10 weeks)

| Feature | Track | Priority | Notes |
|---|---|---|---|
| Temple listing — ISKCON Ghaziabad | DevoteConnect | P0 | Photos, timings, deity, location, contact |
| Devotee onboarding + profile | DevoteConnect | P0 | Phone OTP, name, city, deity pref, photo |
| Temple discovery + follow | DevoteConnect | P0 | Geo + city + deity filter |
| Event creation + registration | Both | P0 | Free + paid, seat limits, countdown |
| Donation flow (UPI/Razorpay) | DevoteConnect | P0 | **Added in v2 per Jatin** — proves monetisation in pilot |
| Community wall (temple-scoped) | DevoteConnect | P0 | Posts, daily schedule, announcements |
| Daily finance entry | MandirOS | P0 | Categorised income + expense |
| Monthly dashboard report | MandirOS | P0 | Total in/out, category breakdown, export PDF |
| Temple admin login + permissions | MandirOS | P0 | Role-gated views |
| Seva Points (basic earn + display) | DevoteConnect | P0 | **Promoted to P0 from P1** — needed to validate engagement |
| Search + filter | DevoteConnect | P1 | City, deity, event type |
| 80G receipt PDF post-donation | DevoteConnect | P1 | Auto-generated, emailed/downloadable |
| Hindi language (Phase 1.5) | Both | P1 | Devanagari pairing, copy translation |
| Org-level dashboard (read-only) | MandirOS | P1 | ISKCON HQ consolidated view |
| Push/SMS notification skeleton | Both | P1 | Wired but used for OTP only in MVP |

### 7.2 Out-of-scope — MVP

- Native mobile app (iOS / Android) — Phase 2
- Devotee social graph (follow/friend across devotees) — Phase 2
- Advanced Seva gamification tiers (mystery challenge, prasad drop) — Phase 2
- Multi-temple org dashboard with approvals — Phase 2
- Budget projection tools — Phase 2
- Full push notification system — Phase 2
- Temple data bulk import — Phase 2
- FCRA compliance layer — Phase 3+
- Marketplace, darshan streaming, yatra tools — Phase 3
- Auditor read-only role — Phase 2

### 7.3 Pilot success criteria — 90 days, ISKCON Ghaziabad

**Admin track**
- Ghaziabad temple fully onboarded on MandirOS
- Finance data entry live (replacing Excel) for 30+ consecutive days
- First monthly dashboard report generated and PDF-exported
- ISKCON Org Head can view consolidated read-only view

**User track**
- ISKCON Ghaziabad temple listed and publicly accessible
- 5+ events created by temple admin
- 200+ event registrations by devotees
- 500+ devotees onboarded
- Community wall active with daily posts
- 50+ successful donations through the platform
- 100+ DAU (DevoteConnect)

---

## 8 · Core Flows

### Flow A — Devotee Onboarding

1. **Land on Ekana** (web/PWA). Hero: "Your digital mandir." CTA: *Start Your Seva Journey*.
2. **Quick registration** — Phone (+91 OTP, 6 digits, 60s expiry) → Name → City → Primary deity preference (optional, skip allowed) → Profile photo (optional, skip allowed).
3. **Temple discovery** — Nearest ISKCON temples shown (geolocation prompt, fallback to city). Filter chips: city / deity / event type.
4. **Follow a temple** — Tap *Follow*. Temple appears in feed. First follow grants +30 Seva Points (one-time intro batch).
5. **Explore + engage** — Browse events, read community wall, see daily schedule, see upcoming festivals. Zero forced friction.
6. **Register for event** — Select event → confirm details (seat count, total) → if paid, Razorpay sheet → confirmation. Seva Points awarded automatically. Prasad Badge issued for the event.

**Drop-off targets**
- Phone → OTP success: ≥ 92%
- OTP → profile complete: ≥ 85%
- Profile → first follow: ≥ 70%
- Follow → event register (within 14d): ≥ 25%

---

### Flow B — Temple Admin Daily Finance Entry

1. **Admin login** — Phone OTP. Role-gated. Lands on MandirOS dashboard, never the public app.
2. **Daily entry screen** — Date auto-filled to today (editable, last 30 days only). Entry type: Income / Expense (segmented control). Category drop-down (pre-set + custom).
3. **Income categories** — Dana, Deity Seva, Prasad Sales, Accommodation, Event Fees, Corporate Donation, Books/Media, Land/Property.
4. **Expense categories** — Prasad/Bhog, Staff Salaries, Utilities, Maintenance, Festival Decoration, Outreach/Marketing, Capital Investment, Miscellaneous.
5. **Submit entry** — Amount (paise, formatted ₹) + category + optional note (≤ 280 chars). Submitted. Instantly reflected in today's running total + this-week chart.
6. **Edit/undo** — Soft-delete window of 24h. After 24h, only platform admin can void; voids create a counter-entry, never delete.
7. **Monthly close** — System auto-generates monthly report at end of month. Export as PDF + CSV. Shareable link (signed, expires) to ISKCON Org Head.

**Habit targets**
- Daily entry compliance rate: ≥ 80% (a "day with entries" / "open days")
- Median time to log a single entry: ≤ 15 seconds
- Reconciliation errors flagged by system: ≤ 2/month

---

### Flow C — Event Creation (Temple Admin)

1. **Create event** — Title, description (md), date/time (single or recurring P2), deity association (optional), image upload (one hero, max 2MB).
2. **Set capacity** — Total seats (optional, unlimited if blank). Live countdown shown to devotees when < 20% remaining.
3. **Set price** — Free or paid (₹ amount, INR only). Paid events enable Razorpay at registration.
4. **Publish** — Event goes live on temple listing. Followers see in feed (Phase 2 notification, MVP = feed only).
5. **Registration flow** (devotee side) — User selects event → confirms → if paid: Razorpay sheet → confirmation. Seva Points earned automatically.
6. **Admin view** — Real-time registration count. Attendee list with phone (PII-gated, only viewable, not exportable until admin-of-record consents). CSV export of count summary always available.

---

### Flow D — Donation (new in v2)

1. **Trigger** — Devotee on temple profile → CTA *Offer Donation*. Or from event page → optional add-on donation toggle.
2. **Amount** — Pre-set chips (₹101, ₹501, ₹1,001, ₹2,501, ₹5,001) + custom field. Min ₹11, max ₹2,00,000 per single transaction (per Razorpay UPI limits).
3. **Purpose** — General donation / Specific deity service / Festival / Construction (custom labels per temple, admin-defined).
4. **PAN prompt** — Only if amount ≥ ₹2,000 (80G threshold trigger). PAN stored hashed, used for receipt only.
5. **Razorpay sheet** — UPI / card / netbanking. India-only (MVP — no foreign payments, blocks FCRA implication).
6. **Capture** — Success → in-app confirmation animation (calm, not celebratory) → Seva Points awarded (+50) → 80G receipt PDF emailed (P1, generated by Phase 1.5).
7. **Failure handling** — Razorpay timeout / failure → retry CTA → fall back to UPI-link copy. Failed donations never award points.

**Compliance gates** (see §15)
- Temple must have 80G certificate uploaded to receive donations (verified by platform admin)
- Receipt format approved by tax counsel
- Refunds: 7-day window via temple admin → escalates to platform admin

---

### Flow E — Org Head Cross-Temple View (P1, MVP-eligible read-only)

1. Login → org dashboard
2. List of all temples in their network with key KPIs (this month: revenue, expense, net, donor count, event count)
3. Click into a temple → read-only view of monthly dashboard + transaction log
4. Compare 2–4 temples side-by-side (P1)
5. Export consolidated PDF for trust meeting

---

## 9 · Screen Inventory

### 9.1 Landing page (ekana.in) — marketing site

| # | Screen | Key sections | Notes |
|---|---|---|---|
| L01 | Home | Hero + north star, Two-product reveal, Pilot story (Ghaziabad), Early-access signup, Founder note | Above the fold: tagline + single CTA |
| L02 | For Devotees | Discover + follow + earn + community + donate | DevoteConnect pitch |
| L03 | For Temples | Finance + dashboards + events + community + revenue projections | MandirOS pitch |
| L04 | Pilot — Ghaziabad | Story, partner, 90-day timeline, what we're testing | Trust-building |
| L05 | About / Founders | Jatin + advisors + thesis | Trust-building |
| L06 | Contact / Press | Email + WhatsApp + press kit zip | — |
| L07 | Legal (4) | Privacy / Terms / Refund / Compliance | Required for Razorpay onboarding |

### 9.2 DevoteConnect (web + PWA)

**Public (unauth)**
| # | Screen | Notes |
|---|---|---|
| D01 | Home (unauth) | Hero, search, featured temple of the day, CTA Sign in |
| D02 | Temple profile (public) | Photos, timings, address, upcoming events, recent community posts, follower count |
| D03 | Event detail (public) | Hero image, date, capacity countdown, register CTA → auth prompt |
| D04 | Search results | Filterable list of temples + events |
| D05 | Auth — phone | Single phone input, OTP next |
| D06 | Auth — OTP | 6-digit input, resend after 30s |

**Onboarding (post-auth)**
| # | Screen | Notes |
|---|---|---|
| D07 | Onboard — name | Single field, skip not allowed |
| D08 | Onboard — city | Autocomplete India cities + "use my location" |
| D09 | Onboard — deity pref (optional) | Chip grid: Krishna/Rama/Shiva/Devi/Ganesha/None |
| D10 | Onboard — photo (optional) | Upload or skip |
| D11 | Onboard — first follow | Show 3 nearest temples + "+30 Seva Points on first follow" |

**Authenticated devotee**
| # | Screen | Notes |
|---|---|---|
| D12 | Feed | Posts from followed temples, by recency. Hero card for today's daily shloka. |
| D13 | Discover | Map + list toggle. Filters: city, deity, event type, distance |
| D14 | Temple profile (auth) | Same as public + Follow state + Donate CTA + Register for event CTAs |
| D15 | Event detail (auth) | Register CTA → confirm sheet (free) or Razorpay sheet (paid) |
| D16 | Registration confirmation | Prasad Badge issued, Seva Points animation, calendar add CTA |
| D17 | Donation flow | Amount chips + custom + purpose + PAN if needed → Razorpay |
| D18 | Donation confirmation | Seva Points awarded, receipt status, share CTA |
| D19 | Profile (self) | Photo, level, points, streak, badges, donation history, event history |
| D20 | Profile (other) | Same minus PII (no phone/email) |
| D21 | Community wall (temple-scoped) | Post composer (if follower), feed of posts, react/comment |
| D22 | Settings | Edit profile, language, notifications, sign out, delete account |
| D23 | Seva history | Chronological ledger of all Seva Points earned, downloadable |

### 9.3 MandirOS (web admin)

| # | Screen | Role | Notes |
|---|---|---|---|
| M01 | Login | All admin | Phone OTP + invite code (first time) |
| M02 | Dashboard home | All admin | Today's running total, this-week trend, quick-entry shortcut |
| M03 | Daily entry | Data Entry + Manager | Inline form, instant submit |
| M04 | Transaction log | Manager | Filterable by date / type / category, soft-delete window |
| M05 | Monthly dashboard | Manager | Charts (revenue/expense by category, trend, top categories), export PDF/CSV |
| M06 | Events list | Manager + Data Entry | Drafts, published, completed |
| M07 | Event create / edit | Manager | All event fields |
| M08 | Event detail (admin) | Manager | Registration count, attendee list (PII-gated), CSV summary |
| M09 | Temple profile editor | Manager | Edit photos, timings, deities, contact, description |
| M10 | Team & roles | Manager | Invite staff, assign role, deactivate |
| M11 | Org dashboard | Org Head | All temples in network, KPI table, drill-in |
| M12 | Org temple drill-in | Org Head | Read-only monthly view of any network temple |
| M13 | Settings | All admin | Profile, password (re-OTP), org info |
| M14 | Audit log | Manager + Org Head | All actions on their scope, immutable |

### 9.4 Shared / cross-product

| # | Screen | Notes |
|---|---|---|
| S01 | 404 / not found | Calm, on-brand |
| S02 | 500 / error | "Pranam — something broke. We've logged it." + support email |
| S03 | Maintenance | Scheduled downtime banner |
| S04 | Email templates (5) | OTP, welcome, event confirmation, donation receipt, monthly summary |

**Total screen count (MVP)**: ~50 unique screens (incl. states). Budget 60–75 with empty/loading/error variants.

---

## 10 · MandirOS — Finance Layer Detail

### 10.1 Income categories (MVP)

| Code | Label | Description |
|---|---|---|
| `INC_DANA` | Dana | General voluntary donations, hundi collections |
| `INC_DEITY` | Deity Seva | Archana, abhishek, special puja |
| `INC_PRASAD` | Prasad Sales | Sweets, bhog, packaged prasad |
| `INC_ACCOM` | Accommodation | Dharamshala, guest rooms |
| `INC_EVENT` | Event Fees | Retreat, programme registrations |
| `INC_CORP` | Corporate Donation | CSR, institutional donors |
| `INC_BOOKS` | Books / Media Sales | Bhagavad Gita, merchandise |
| `INC_PROPERTY` | Land / Property | Temple property rental |
| `INC_OTHER` | Other (admin-defined) | Custom labels with audit trail |

### 10.2 Expense categories (MVP)

| Code | Label | Description |
|---|---|---|
| `EXP_PRASAD` | Prasad / Bhog | Ingredients, sweets, cooking |
| `EXP_STAFF` | Staff Salaries | Priests, cooks, security, admin |
| `EXP_UTIL` | Utilities | Electricity, water, gas, internet |
| `EXP_MAINT` | Maintenance | Repairs, cleaning, upkeep |
| `EXP_FESTIVAL` | Festival Decoration | Flowers, lights, stage, banners |
| `EXP_OUTREACH` | Outreach / Marketing | Printing, promotions |
| `EXP_CAPITAL` | Capital Investment | Construction, renovation |
| `EXP_MISC` | Miscellaneous | Unplanned, petty cash |
| `EXP_OTHER` | Other (admin-defined) | Custom labels |

### 10.3 Dashboard views by role

| Role | View | Access |
|---|---|---|
| Data Entry Admin | Daily entry form + this-week summary | Enter + view own temple only |
| Temple Manager | Full monthly dashboard, category breakdown, trend, export | View + approve own temple |
| Org Head | Cross-temple consolidated, drill-in, compare (P1) | Read-only, network temples |
| Platform Admin | Everything + audit log | All temples |
| Auditor (Phase 2) | Full transaction log + export only | Read-only, all temples |

### 10.4 Ledger rules

- All amounts in **paise** (INR ×100), display formatted as `₹ X,XX,XXX.XX`
- No editing after 24h — only counter-entries (void with reason)
- Currency lock: INR only at MVP (multi-currency Phase 3+ when global ISKCON onboards)
- Decimal handling: always 2 decimals at display, integer paise at storage
- Daily close: nominal — system never "closes" a day, but daily totals are immutable after 24h
- Monthly close: 5th of next month system locks (counter-entries still allowed)

### 10.5 Reports

- **Monthly Report PDF**
  - Cover: temple, period, generated date, signature line
  - Section 1: Income summary by category (table + pie)
  - Section 2: Expense summary by category (table + pie)
  - Section 3: Net + comparison to previous month
  - Section 4: Daily trend chart
  - Section 5: Notable entries (top 10 by amount)
  - Section 6: Footer with audit trail hash
- **CSV exports** for raw ledger (date, type, category, amount, note, entered_by)
- **Signed URL** for sharing with Org Head (expires 30 days)

---

## 11 · Seva Engine — Gamification Spec

### 11.1 Seva Points earning table

| Action | Points | Cap |
|---|---|---|
| Make a donation (any amount) | +50 | Per transaction |
| Register for a free event | +20 | Per event |
| Attend a paid event (admin marks attended) | +75 | Per event |
| Post on community wall | +10 | Max 3/day |
| Share a temple listing (with referral code) | +15 | Max 2/day |
| Daily app open (streak) | +5 | Per day |
| Complete mystery seva challenge (P2) | +100 | Weekly |
| First visit to a new temple (geofence check-in, P2) | +30 | Per temple, lifetime |
| Refer a new devotee (they sign up + verify) | +200 | Per successful referral |

### 11.2 Level system

| Level | Points threshold | Unlocks |
|---|---|---|
| Shishya | 0–499 | Basic access, follow temples |
| Sadhak | 500–1,999 | Wall posting, streak badge |
| Sevak | 2,000–7,999 | Early event access (24h head start), special badge |
| Bhakt | 8,000–24,999 | Leaderboard featured, exclusive events |
| Mahabhakt | 25,000+ | Verified mark, org recognition |

### 11.3 Octalysis drive map

| Drive | Manifestation |
|---|---|
| CD1 — Epic Meaning | "You are part of digitising India's temple heritage" framing in onboarding + milestones |
| CD2 — Development & Accomplishment | Seva Points per action; 5-tier level system; visible progress bar to next level |
| CD3 — Empowerment & Creativity | Personalise feed by deity/event; monthly seva goal-setting; share darshan posts |
| CD4 — Ownership & Possession | Digital Seva Record (permanent, shareable); Prasad Badges (non-transferable per event); profile as spiritual identity card |
| CD5 — Social Influence | Temple leaderboard; friend activity feed (Phase 2); public seva rank on profile |
| CD6 — Scarcity & Impatience | Limited-seat events with countdown; Sevak+ early access; festival-window badges |
| CD7 — Unpredictability | Daily shloka personalised by deity; mystery seva challenge (P2); surprise "Prasad Drop" notifications (P2) |
| CD8 — Loss & Avoidance | Streak flame badge (lost at 30-day break); rank decay after 60 days inactive; donation-matching windows with countdown |

### 11.4 Anti-patterns we won't use

- ✕ Cash/voucher rewards — breaks devotional purity
- ✕ Pay-to-win for spiritual rank — points are earned, never bought
- ✕ Public shaming for inactive devotees — passive decay only, never notification
- ✕ Aggressive push for streak protection — gentle, not anxious
- ✕ Comparison to other devotees by donation amount as the lead metric

### 11.5 Ethical guardrails

- Donations award flat points (any amount = +50), not amount-proportional, to avoid implicit "donate more = better devotee" signaling
- Leaderboard uses participation, not amount, as default sort
- Mahabhakt verification reviewed by platform admin to prevent gaming
- Streak break is silent — no notification, no shame UI

---

## 12 · Design System & Guidelines

### 12.1 Foundation — adapted from Claude/Anthropic design language

Why Claude DS as foundation:
- Warm, intelligent, restrained — fits a temple product's calm authority
- Paper-feel cream backgrounds map directly to traditional manuscripts
- Slate ink typography reads as scholarly + trustworthy
- Single warm accent (Anthropic orange) maps to temple saffron with minor tweak
- High readability across age demographics (older treasurers + younger devotees)

What we change for Ekana:
- Slightly warmer paper tone (more "manuscript cream" than "soft white")
- Saffron accent at slightly higher chroma + warmer hue than Anthropic orange
- Add devotional gold as supporting accent (used sparingly — Mahabhakt level, badges)
- Devanagari typography pairing for Phase 1.5
- Subtle hand-drawn mandala/yantra patterns as section dividers (not background fills)

### 12.2 Color tokens

#### Primary — Paper & Ink

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#FAF6EE` | `#1B1916` | App background |
| `--paper-raised` | `#FFFFFF` | `#252320` | Cards, sheets |
| `--paper-sunken` | `#F2EDE3` | `#15130F` | Inset wells |
| `--ink` | `#1D1B16` | `#FAF6EE` | Primary text |
| `--ink-muted` | `#5C564B` | `#A8A092` | Secondary text |
| `--ink-faint` | `#8E867A` | `#6E665A` | Tertiary, captions |
| `--rule` | `#E5DDD0` | `#2D2A24` | Borders, dividers |

#### Accent — Saffron (primary action)

| Token | Hex | Use |
|---|---|---|
| `--saffron-50` | `#FDF4EB` | Subtle tint backgrounds |
| `--saffron-100` | `#F9E2C9` | Hover states |
| `--saffron-500` | `#E97B2C` | Primary action (buttons, links) |
| `--saffron-600` | `#C9651A` | Pressed states |
| `--saffron-700` | `#A0500F` | Text-on-paper variant for AA contrast |

#### Supporting — Devotional Gold

| Token | Hex | Use |
|---|---|---|
| `--gold-100` | `#F4E8CC` | Light backgrounds for accolade UI |
| `--gold-500` | `#C8975B` | Mahabhakt badge, verification marks |
| `--gold-700` | `#8B6936` | Text variant on paper |

#### Semantic

| Token | Hex | Use |
|---|---|---|
| `--success` | `#3F8B5C` | Donation success, finance positive |
| `--warning` | `#C97B1A` | Capacity warning, low-stock |
| `--danger` | `#B5392D` | Errors, deletions |
| `--info` | `#3A6EA5` | Informational banners (rare) |

#### Deity-themed background tints (Phase 1.5 — feed personalisation)

| Deity | Tint |
|---|---|
| Krishna | `#E7E0F0` (twilight indigo cream) |
| Rama | `#E8D8C5` (sandalwood) |
| Shiva | `#D5E2DD` (bilva green-grey) |
| Devi | `#F1D5D0` (kumkum pink) |
| Ganesha | `#F0E0CC` (modak cream) |

### 12.3 Typography

#### Type families (English)

- **Display + Headlines**: Tiempos Headline (commercial) OR **Source Serif 4** (open, fallback)
- **Body + UI**: Söhne (commercial) OR **Inter** (open, fallback)
- **Mono / numeric**: JetBrains Mono OR system monospace

#### Devanagari pairing (Phase 1.5)

- **Display**: Tiro Devanagari Hindi
- **Body**: Hind / Mukta

#### Type scale (rem, 16px base)

| Token | Size | Line | Weight | Use |
|---|---|---|---|---|
| `text-display-xl` | 4.5 | 1.05 | 400 (serif) | Landing hero |
| `text-display-lg` | 3.5 | 1.08 | 400 (serif) | Section heroes |
| `text-display-md` | 2.5 | 1.15 | 400 (serif) | Page headlines |
| `text-headline-lg` | 1.875 | 1.2 | 500 (sans) | Sub-page heads |
| `text-headline-md` | 1.5 | 1.25 | 500 (sans) | Card titles |
| `text-headline-sm` | 1.25 | 1.3 | 600 (sans) | Section labels |
| `text-body-lg` | 1.125 | 1.55 | 400 (sans) | Long-form |
| `text-body` | 1.0 | 1.55 | 400 (sans) | Default |
| `text-body-sm` | 0.875 | 1.5 | 400 (sans) | Compact UI |
| `text-caption` | 0.75 | 1.4 | 500 (sans, tracked) | Labels, captions |
| `text-numeric` | 1.0 | 1.2 | 500 (mono) | Money, counts |

#### Devotional micro-typography rules

- Sanskrit / Hindi terms inline in English UI: italic style off (Devanagari script doesn't italicise), use weight increase instead
- Currency: always `₹` symbol (never "Rs." or "INR"), grouped Indian-style (`₹1,00,000`)
- Dates: `7 Aug 2026` (no leading zero, full month abbreviated, year 4-digit)
- Times: 12h with am/pm lowercase (`5:30 am`)
- Numbers: thousands grouping per Indian system (`12,34,567`)

### 12.4 Spacing & layout

- **Base unit**: 4px (0.25rem)
- **Rhythm**: 8/12/16/24/32/48/64/96/128 px scale
- **Container max-widths**:
  - Marketing landing: 1280px
  - DevoteConnect web: 1120px (feed-centric, narrow column)
  - MandirOS: 1440px (data-dense)
- **Grid**: 12-col responsive, 24px gutter desktop / 16px tablet / 12px mobile
- **Safe areas**: respect iOS notch + Android nav bar via env() in PWA

### 12.5 Motion

- **Default ease**: `cubic-bezier(0.25, 0.1, 0.25, 1)` — calm ease-out
- **Default duration**: 240ms
- **Page transitions**: 320ms cross-fade with 8px Y translate
- **Modal/sheet open**: 280ms scale (0.96 → 1) + fade
- **List item enter**: 180ms stagger, 40ms delay between items
- **Hover lift**: 4px Y translate + soft shadow, 120ms
- **Reduced motion**: respect `prefers-reduced-motion`, kill all non-essential animation
- **No bounce, no spring, no parallax** — devotional context demands calm, not playful

### 12.6 Iconography

- **Stroke width**: 1.5pt at 24px base size
- **Style**: Outline, rounded caps, square joins
- **Library base**: Phosphor Icons (regular weight) — covers 80%
- **Custom set**: ~30 devotional icons (lotus, diya, conch, om, mandala, deity silhouettes, prasad bowl, hundi box, garland, agarbatti, dhoop, shankha, trishul)
- **No emoji** in product UI

### 12.7 Imagery

- **Hero photography**: warm, candid, devotional — avoid stock-photo over-saturation
- **Aspect ratios**: 16:9 (event cards), 4:5 (temple cards), 1:1 (profile)
- **Treatment**: warm-tone preserved, slight grain at 4%, never over-stylised filters
- **Patterns**: subtle yantra/mandala line art at 6–8% opacity as section dividers (not background fills)
- **No AI-generated deity imagery** — religious accuracy + consent demand real photography or commissioned art

### 12.8 Component primitives (shadcn/ui base, Ekana-tuned)

| Component | Variants | Notes |
|---|---|---|
| Button | primary (saffron), secondary (paper-raised + rule), ghost, danger, link | 40/44/48 px heights; loading + disabled states |
| Input | text, number (₹), tel, otp, search, textarea | Inline label option, validation message slot |
| Select | single, multi, combobox | Devanagari support, keyboard nav |
| Card | default, raised, sunken, deity-tinted | Optional header/footer slots |
| Sheet | side (right desktop, bottom mobile), full | Razorpay sheet container |
| Dialog | confirm, alert, form | Always dismissible by ESC + backdrop |
| Toast | success, warning, error, neutral | Top-right desktop, bottom mobile |
| Banner | info, warning, danger, maintenance | App-level alerts |
| Tabs | line, pill | Default = line (more editorial) |
| Table | default, dense, expandable rows | MandirOS-heavy |
| Chip / Pill | filter, status, badge | Used for filters, level, badges |
| Avatar | size 24/32/40/64, fallback initials | Devotee profile |
| Empty state | illustration + headline + body + CTA | Bespoke per surface |
| Progress | bar, ring | Seva level progress |
| Stepper | onboarding, event registration | Numbered + iconified |
| Skeleton | text, card, table | All async UI |

### 12.9 Accessibility

- **WCAG 2.1 AA** baseline target; AAA for body text contrast where achievable
- Minimum text size: 14px body, 12px caption (avoid for primary content)
- Tap target minimum: 44×44px (Apple HIG)
- Focus rings: 2px solid saffron-500, 2px offset, never `outline: none`
- Form fields: always labeled (no placeholder-as-label)
- Modal trap focus, restore on close
- All interactive elements keyboard-navigable
- Screen reader: aria-labels on icon-only buttons, live regions for toasts
- Color: never the only signal (always pair with icon or text)
- Older devotee consideration: optional "Larger text" toggle in settings (+15% scale)
- Devanagari font fallbacks for low-end Android devices

### 12.10 Density

- **DevoteConnect**: medium-low density, breathable — devotional context, single-task-per-screen
- **MandirOS**: medium-high density on dashboards, medium on entry forms — power-user efficiency without overwhelm
- **Landing**: low density, editorial — premium feel for stakeholders

---

## 13 · Tech Stack — Proposed (full liberty per Jatin)

### 13.1 Stack at a glance

| Layer | Choice | Rationale |
|---|---|---|
| Web framework | **Next.js 15 (App Router + RSC + Server Actions)** | Best-in-class for SEO (landing) + dynamic (apps); huge ecosystem; pairs well with AI codegen |
| Language | **TypeScript** (strict) | Type safety, refactor confidence, AI tools fluent |
| UI components | **shadcn/ui + Radix primitives** | Own the code, not a dep; full styling control; accessible |
| Styling | **Tailwind CSS v4** | Speed, consistency, design tokens-friendly |
| Charts | **Recharts** | Lightweight, React-native, good defaults |
| Forms | **React Hook Form + Zod** | Validation, perf, schema-first |
| Animation | **Framer Motion** | Calm motion, reduced-motion aware |
| Maps | **Mapbox GL JS** | Free tier covers MVP; better India coverage than alternatives at this scale |
| Auth | **Supabase Auth (Phone OTP via MSG91 webhook)** | India-first SMS; respects data residency |
| DB | **Supabase Postgres (ap-south-1 / Mumbai)** | India residency; RLS native; managed; cheap |
| Storage | **Supabase Storage** (S3-compatible) | India region; cheap; signed URLs |
| Edge/server logic | **Supabase Edge Functions + Next.js Route Handlers** | Mixed model — server actions for app, edge for webhooks |
| Payments | **Razorpay** | Indian compliance, UPI native, 80G partner integration |
| SMS | **MSG91** | India transactional SMS, DLT-compliant |
| Email | **Resend** | Modern, fast, good templating |
| Analytics | **PostHog (EU/self-host option for India residency)** OR **Plausible + Mixpanel** | Privacy-respecting product analytics |
| Error tracking | **Sentry** | Standard, India region option |
| Hosting | **Vercel** (Next.js) + **Supabase ap-south-1** | Vercel has India edge POPs; Supabase Mumbai |
| Static assets | **Cloudflare R2** (optional, for cost) | India PoPs |
| Job queue | **Inngest** OR **Supabase pg_cron + edge fns** | Receipt generation, monthly close, streak resets |
| Search | **Postgres full-text** (MVP) → **Typesense** (Phase 2) | Avoid premature complexity |
| PDF generation | **react-pdf** or **Puppeteer-on-edge** | Monthly reports, 80G receipts |
| Internationalisation | **next-intl** | Phase 1.5 Hindi |

### 13.2 Why not X

- **Why not Firebase?** Data residency in India is harder; Supabase Mumbai cleaner.
- **Why not native mobile (React Native) at MVP?** PWA covers 90% of devotee use cases; native blocks ship date by 4–6 weeks; ISKCON HQ doesn't need it to validate; mobile is explicit Phase 2 per PRD v1.
- **Why not Stripe?** Razorpay dominates India for UPI + 80G + DLT compliance; Stripe India is more limited for our use case.
- **Why not WordPress for landing?** Marketing site needs to share design system + auth links with the app; Next.js keeps it monorepo + consistent.
- **Why not Notion-style block editor for community wall?** Overkill at MVP; markdown + images covers 95% of devotee posts.

### 13.3 Monorepo layout

```
ekana/
├── apps/
│   ├── web/                  # Next.js — landing + DevoteConnect (unified routing)
│   ├── admin/                # Next.js — MandirOS
│   └── docs/                 # Internal docs site (optional)
├── packages/
│   ├── ui/                   # shadcn-based design system, shared
│   ├── db/                   # Drizzle schema + migrations
│   ├── types/                # Shared TS types (zod schemas)
│   ├── lib/                  # Razorpay, MSG91, Mapbox wrappers
│   └── tokens/               # Design tokens (color, type, spacing) as JSON + CSS
├── supabase/
│   ├── migrations/
│   └── functions/            # Edge functions
└── infra/
    ├── seed/                 # Seed scripts (Ghaziabad temple, categories)
    └── ops/                  # Deploy scripts, backups
```

Tooling: **Turborepo + pnpm**.

### 13.4 Environments

| Env | URL | DB | Razorpay mode | Notes |
|---|---|---|---|---|
| Local | localhost | Local Supabase | test | Per-dev |
| Preview | `*.ekana-preview.vercel.app` | Branch DB | test | PR previews |
| Staging | `staging.ekana.in` | Staging Supabase | test | Internal QA |
| Production | `ekana.in` + `admin.ekana.in` | Prod (ap-south-1) | live | Pilot live |

---

## 14 · API Surface + Integrations

### 14.1 Internal API style

- **Server Actions** (Next.js) for app-internal mutations — typed end-to-end
- **Route handlers** (`/api/v1/*`) for webhook receivers + future public API
- **RPC over Postgres** via Supabase for direct table reads where appropriate (RLS-guarded)
- All public-facing endpoints rate-limited (Upstash Redis or Supabase rate limit middleware)

### 14.2 Key endpoints (MVP)

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/auth/otp/request` | POST | Send OTP via MSG91 |
| `/api/v1/auth/otp/verify` | POST | Verify OTP, issue session |
| `/api/v1/temples` | GET | List, search, filter |
| `/api/v1/temples/[slug]` | GET | Detail |
| `/api/v1/temples/[id]/follow` | POST/DELETE | Toggle follow |
| `/api/v1/events` | GET / POST | List / create |
| `/api/v1/events/[id]/register` | POST | Register (free or paid) |
| `/api/v1/donations/order` | POST | Create Razorpay order |
| `/api/v1/donations/verify` | POST | Verify signature, capture |
| `/api/v1/finance/entries` | GET / POST | Admin ledger |
| `/api/v1/finance/reports/monthly` | GET | Generate + return signed URL |
| `/api/v1/community/posts` | GET / POST | Wall |
| `/api/v1/community/posts/[id]/reactions` | POST / DELETE | React |
| `/api/v1/seva/ledger` | GET | Devotee's own ledger |
| `/api/v1/webhooks/razorpay` | POST | Razorpay webhook receiver |
| `/api/v1/webhooks/msg91` | POST | SMS delivery webhook |

### 14.3 Third-party integrations

| Integration | Purpose | Phase |
|---|---|---|
| **MSG91** | OTP SMS + transactional | MVP |
| **Razorpay** | Donations, paid events | MVP |
| **Mapbox** | Temple discovery map | MVP |
| **Resend** | Email (receipts, monthly summary, welcome) | MVP |
| **PostHog / Plausible** | Product analytics | MVP |
| **Sentry** | Error tracking | MVP |
| **Cloudinary / Supabase Storage** | Image hosting + transform | MVP |
| **WhatsApp Business API** | Event reminders, receipts | Phase 2 |
| **Google Calendar / .ics** | Add to calendar (one-way export) | MVP P1 |
| **Tally connector** | Export to Tally for temples that use it | Phase 2 |

### 14.4 Webhook resilience

- All webhook handlers idempotent (key = provider event ID)
- Signed verification mandatory (Razorpay HMAC, MSG91 token)
- Retry-safe with at-least-once delivery semantics
- DLQ via Supabase queue table for failed handlers

---

## 15 · Compliance, Legal, Data Sovereignty

### 15.1 Hard requirements

- **Data residency**: All PII + financial data stored in India (ap-south-1 / Mumbai). No cross-border replication at MVP.
- **PII inventory**: Phone, name, city, profile photo, PAN (if donor crosses ₹2k), donation history. All encrypted at rest (Supabase default) and in transit (TLS 1.3).
- **Right to delete**: Devotees can delete their account from Settings → all PII + Seva ledger anonymised within 30 days. Finance records (donations) retained per IT Act for 7 years.
- **Data export**: Devotees can request full export of their data (JSON, signed URL, 7-day expiry).

### 15.2 80G compliance

- **Pre-condition for donations**: Temple must upload 80G certificate + PAN, verified by platform admin before donations enabled.
- **Receipt generation**: Auto-generated PDF with required fields (donor name, donor PAN if ≥₹2k, temple PAN, temple 80G reg number, amount, date, mode, unique receipt number).
- **Receipt storage**: 7-year retention per IT Act.
- **Counsel sign-off**: Legal review of receipt format + donation T&Cs before going live.

### 15.3 FCRA

- **Not in MVP** — donations from foreign sources (NRI, foreign citizens) are blocked at payment-gateway level. Razorpay flags non-Indian payment instruments → reject.
- **Phase 3+**: dedicated FCRA-compliance module for temples with FCRA registration.

### 15.4 GST

- Donations are not GST-taxable.
- Prasad sales, event fees, accommodation are GST-applicable for temples crossing threshold (₹20L turnover). Out of MVP scope — admins log gross, GST reconciliation manual in Phase 2.

### 15.5 RBI / Payments

- Donations and event fees flow via Razorpay → temple bank account.
- Settlement T+2 typical; reflected in MandirOS as "Razorpay receivable" pending → "captured" on settlement.
- No platform wallet at MVP (avoids PA license complexity).

### 15.6 SMS / DLT

- All transactional SMS templates registered on DLT via MSG91.
- Marketing SMS not used at MVP.

### 15.7 Privacy + T&C

- Privacy policy + T&C drafted with IP counsel (mandatory before Razorpay live key approval).
- Required pages: Privacy, Terms, Refund, Compliance (80G/FCRA stance), Contact.
- Cookie banner: India doesn't mandate, but disclose tracking for PostHog/Plausible.

### 15.8 Content moderation

- Community wall: temple admin can pin/hide/remove posts on their temple's wall.
- Platform admin: review + remove pipeline for reported posts.
- Anti-spam: per-user rate limits (3 posts/day, 5 comments/post) + Hindi/English profanity filter (custom dictionary).

### 15.9 Religious sensitivity

- No third-party advertising on devotee surfaces at MVP.
- No comparative deity ranking, leaderboards by faith branch, or controversial public surfaces.
- Editorial review for any platform-generated devotional content (daily shloka attributions, festival info).

---

## 16 · Analytics + Instrumentation

### 16.1 Tool

PostHog (self-hosted India OR EU region) — events + product analytics + feature flags + session replay (sample 1%).

### 16.2 Core events (MVP)

| Event | Properties | Why |
|---|---|---|
| `auth_otp_requested` | phone_hash, channel | Funnel start |
| `auth_otp_verified` | success, attempts | Conversion |
| `onboarding_step_completed` | step, total_time_ms | Drop-off |
| `temple_viewed` | temple_id, source | Discovery |
| `temple_followed` | temple_id, follower_total | Engagement |
| `event_viewed` | event_id, temple_id | Funnel start |
| `event_registered` | event_id, paid, amount_paise | Conversion |
| `donation_initiated` | temple_id, amount_paise, purpose | Funnel start |
| `donation_succeeded` | donation_id, amount_paise, method | Revenue |
| `donation_failed` | reason, attempts | Reliability |
| `wall_post_created` | temple_id, has_image | Engagement |
| `wall_post_reacted` | post_id, kind | Engagement |
| `seva_points_earned` | action, points, total_after | Engagement |
| `finance_entry_created` | temple_id, type, category, amount_paise | Habit |
| `monthly_report_generated` | temple_id, month | Value delivery |
| `dashboard_viewed` | role, temple_id | Power user |

### 16.3 Dashboards

- **North Star dashboard**: weekly DAU, devotee onboards, donations count + sum, events registered, admin daily-entry compliance rate
- **Funnel**: phone → OTP → profile → first follow → first event reg → first donation
- **Habit**: admin daily-entry compliance per temple per day
- **Pilot**: ISKCON Ghaziabad live dashboard tracking 90-day success criteria

### 16.4 Pre-instrumentation rule

Every new feature must define its 1–2 success events + 1 failure event before shipping. No silent features.

---

## 17 · Performance + Accessibility Budgets

### 17.1 Performance budgets (DevoteConnect, mobile-3G representative)

| Metric | Target | Hard cap |
|---|---|---|
| LCP | < 2.0s | 2.5s |
| FID / INP | < 100ms | 200ms |
| CLS | < 0.05 | 0.1 |
| TTI | < 3.5s | 5.0s |
| Initial JS (gzip) | < 120 KB | 180 KB |
| Initial CSS (gzip) | < 20 KB | 30 KB |
| First image weight | < 80 KB | 150 KB |

### 17.2 Performance practices

- RSC by default; client components only where interactive
- Image: Next/Image with AVIF/WebP, India-optimised CDN
- Font: preload, subset (Devanagari + Latin only), `font-display: swap`
- Bundle: route-based code split, dynamic import for Razorpay/Mapbox
- Map: lazy-load Mapbox GL only when discovery surface opens
- Charts: server-render to SVG where possible; client only for interactivity

### 17.3 Accessibility budgets

- 100% AA contrast on text
- 100% keyboard-navigable critical flows (donation, event registration, finance entry)
- Lighthouse a11y ≥ 95 on every release
- Screen reader (NVDA + VoiceOver) tested on 5 key flows pre-launch

---

## 18 · Edge Cases + Error States

### 18.1 Auth

- OTP service down → fallback to second-provider or queue + retry banner
- User changes phone → re-OTP + identity re-link flow (Phase 2)
- Phone number reused (rare) → contact platform admin
- VPN / international IP → still allow signup (phone is the proof)

### 18.2 Donations

- Razorpay declines → friendly error, retry, fallback to UPI-link copy
- Webhook lost → cron reconciliation every 15 min vs Razorpay API
- Refund requested → admin → 7-day window auto-process, beyond that platform admin
- Donation succeeds but receipt fails → mark donation captured, queue receipt for retry
- Double-spend / duplicate webhook → idempotency on `razorpay_payment_id`

### 18.3 Finance entries

- Wrong amount entered → 24h soft-delete window; beyond that, counter-entry only
- Network drops mid-entry → optimistic UI + retry queue; user sees "pending sync" badge
- Multiple admins entering simultaneously → no lock, last-write-wins per row (entries are independent)
- Month-end edge: entries at 11:59 PM → use server time (Asia/Kolkata) as source of truth

### 18.4 Events

- Capacity exceeded → block registration, suggest waitlist (P1)
- Event cancelled by admin → notify registered devotees (email at MVP, push at P2), auto-refund paid registrations
- Time-zone confusion → all events in Asia/Kolkata, displayed in IST

### 18.5 Community wall

- Toxic/spam post → admin can hide; reported posts queued for platform admin
- Image upload fails → retry, fallback to text-only post
- Long post → 1000-char hard cap with live counter
- Devanagari input edge cases → test IME on Android Chrome

### 18.6 Permissions

- Role downgrade (e.g., Manager → Data Entry) → in-flight session invalidated within 5 min via auth cookie revocation
- Org Head invited to wrong org → platform admin can re-scope

### 18.7 Data integrity

- Soft-delete only for first 24h; thereafter immutable + counter-entry
- All deletes (where allowed) logged in `audit_log` with diff
- Backups: Supabase daily PITR + weekly off-site (encrypted S3 ap-south-1)

---

## 19 · Phased Roadmap

### Phase 0 — Spec & Design (Weeks 0–2)

- PRODUCT.md, TASKS.md, PITCH_DECK.md
- Design system Figma file + tokens
- Wireframes for all P0 screens
- ISKCON Ghaziabad MoU push
- Razorpay merchant onboarding initiated
- Legal counsel engaged for T&C + 80G

### Phase 1 — MVP Build (Weeks 2–10)

**Weeks 2–4**: Foundations
- Monorepo, design system code, auth (OTP), Postgres schema, Supabase RLS
- Landing page live (early-access signup)

**Weeks 4–7**: DevoteConnect + MandirOS core
- Temple profile + discovery
- Event creation + registration (free)
- Daily finance entry + monthly dashboard
- Community wall
- Seva Points basic earn + display

**Weeks 7–9**: Donation flow + polish
- Razorpay integration end-to-end
- 80G receipt generation (P1)
- Org Head read-only dashboard
- Accessibility + perf budget audit
- Hindi pairing prep (i18n scaffold)

**Week 9–10**: Pilot prep
- ISKCON Ghaziabad data migration (Excel → MandirOS)
- Admin training session
- Soft-launch with 20 invited devotees
- Bug bash + content seed (10 wall posts, 3 events)

### Phase 2 — Pilot (Weeks 10–22, 90 days)

- Live with ISKCON Ghaziabad temple + devotees
- Weekly review with treasurer + community lead
- Hindi (Phase 1.5) shipped mid-pilot
- Onboard 1–2 additional ISKCON temples as warm pilots (testing scale)
- Anti-metrics watch + remediation

### Phase 3 — Scale (3–9 months post-pilot)

- 10+ ISKCON temples
- Native mobile (iOS + Android)
- Full Seva gamification (mystery challenge, prasad drop, leaderboards)
- MandirOS active management (budgets, approval workflows)
- Org Dashboard for ISKCON HQ (compare, alert)
- Revenue cut on event fees + paid surfaces

### Phase 4 — Expand (9–24 months)

- 100+ temples (non-ISKCON onboarding)
- EKANA Marketplace (prasad, puja kits)
- Live darshan streaming
- Yatra (pilgrimage) planning
- AI-personalised seva recommendations

### Phase 5 — Platform (24+ months)

- Compliance suite (80G, FCRA, audit)
- Global ISKCON network (600+)
- Developer API
- EKANA Foundation (1 lakh temples by 2030)

---

## 20 · Success Metrics + Anti-Metrics

### 20.1 Pilot — 90 days (Ghaziabad)

| Metric | Target | Why it matters |
|---|---|---|
| Temples onboarded on MandirOS | 1 | Proof of concept |
| Devotees registered | 500+ | Community seed |
| Events created by admin | 5+ | Admin usability |
| Event registrations by devotees | 200+ | Engagement + discovery |
| Donations succeeded (count) | 50+ | Monetisation proof |
| Donations succeeded (₹ sum) | ₹2,00,000+ | Monetisation scale |
| Monthly finance report generated | 1+ | Core MandirOS value |
| DAU (DevoteConnect) | 100+ | Stickiness |
| Admin daily-entry compliance rate | 80%+ | Habit formation |

### 20.2 Anti-metrics — signal something is wrong

- ✕ Admin stops entering data after week 2 → onboarding / habit loop broken
- ✕ Community wall empty after 30 days → content strategy failing
- ✕ Events created but no registrations → discovery or trust problem
- ✕ Temple data inaccurate / outdated → data maintenance process broken
- ✕ High devotee registration, low return visits → engagement layer not working
- ✕ Donation initiated rate > 5% but success rate < 70% → payment friction or trust gap
- ✕ 80G receipt complaints > 5% → compliance posture broken
- ✕ Net Promoter Score from temple admin < 30 → wrong product for them

### 20.3 North-star metric (post-pilot)

**Weekly Active Devotees per Temple × Admin Daily-Entry Compliance × Donation Conversion** — single composite that captures all three sides (devotee engagement, admin habit, monetisation).

---

## 21 · Open Decisions

These must be resolved before respective phases ship.

| # | Decision | Owner | Deadline | Status |
|---|---|---|---|---|
| OD-01 | Razorpay merchant onboarding for ISKCON Ghaziabad — direct vs sub-merchant | Jatin + ISKCON | Pre-build | Open |
| OD-02 | Legal counsel for T&C + 80G + privacy | Jatin | Week 1 of build | Open |
| OD-03 | Founders' commitment — solo or co-founder needed for org-head pitch credibility | Jatin | Pre-pilot | Open |
| OD-04 | Domain — `ekana.in` vs `ekana.org` vs `getekana.com` | Jatin | Week 1 | Open |
| OD-05 | Marketing budget for pilot launch — paid acquisition or organic only | Jatin | Pre-pilot | Open |
| OD-06 | Pilot success ⇒ pricing posture for next 10 temples — per-temple SaaS vs ISKCON org deal | Jatin | Post-pilot | Open |
| OD-07 | Content seed — who writes daily shloka, festival info | Jatin | Week 6 | Open |
| OD-08 | Brand identity — Ekana wordmark, logomark, sub-brand visual for DevoteConnect/MandirOS | Jatin | Week 2 | Open |
| OD-09 | Hindi translation partner — in-house or vendor | Jatin | Week 7 | Open |
| OD-10 | Hosting — Vercel India edge OR self-hosted India for full sovereignty | Jatin | Week 3 | Open |

---

## 22 · Glossary

- **Aarti**: ritual worship with light, sung
- **Bhog**: food offered to deity, served as prasad after
- **Dana**: voluntary donation (Sanskrit root)
- **Darshan**: viewing of the deity, primary devotional act
- **Devanagari**: script used for Hindi, Sanskrit, Marathi
- **80G**: section of Indian Income Tax Act granting tax deduction for donations to registered charities
- **FCRA**: Foreign Contribution Regulation Act — rules around foreign donations
- **Hundi**: donation collection box at temples
- **ISKCON**: International Society for Krishna Consciousness
- **JTBD**: Jobs to be done
- **MoU**: Memorandum of understanding
- **Paise**: 1/100 of an INR (storage unit)
- **PAN**: Permanent Account Number — Indian tax ID
- **Prasad**: blessed food/offering distributed to devotees
- **PWA**: Progressive Web App
- **RLS**: Row-Level Security (Postgres)
- **Seva**: selfless service, devotional act
- **Shloka**: Sanskrit verse
- **UPI**: Unified Payments Interface — India's instant payment system
- **Yantra**: geometric devotional diagram

---

## 23 · Changelog

- **17 May 2026 — v2.0** Detailed PRD authored from v1 PDF. Added: data model, screen inventory, design system, tech stack, API surface, compliance section, edge cases, analytics, performance budgets. Promoted donations to MVP P0, Seva Points basic to P0. Added Flow D (donations). Confirmed Studio context (Monolith owns IP, ISKCON Ghaziabad = first pilot).
- **May 2026 — v1.0** Initial PRD by Jatin Kumar (PDF).
