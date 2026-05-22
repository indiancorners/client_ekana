# PITCH_DECK.md — EKANA · Stakeholder Pitch

**Version**: v1.0
**Date**: 17 May 2026
**Audience (primary)**: ISKCON Ghaziabad trust + ISKCON India HQ ops leads
**Audience (secondary)**: temple trust boards, advisors, potential angel backers
**Length**: ~18 slides · ~20-minute walkthrough + 10-min Q&A
**Tone**: confident, restrained, evidence-led — never salesy
**Design language**: matches `PRODUCT.md §12` (Claude DS adapted — paper, saffron, serif headlines)
**Source of truth**: `PRODUCT.md` v2.0

---

## How to read this file

Each slide has:
- **Slide N — Title** — what's on screen
- **On-screen** — verbatim copy + visual direction
- **Presenter notes** — what Jatin says, in beats
- **Why this slide** — what we're proving here

---

## Slide 1 — Title

**On-screen**
> **EKANA**
> *Digitising India's temple ecosystem.*
>
> Presented to ISKCON Ghaziabad · ISKCON India HQ
> By Jatin Kumar · Monolith Studio
> Aug 2026

**Visual**
- Cream paper background. Centered serif wordmark. Subtle yantra watermark at 6% opacity.
- A single saffron underline beneath the wordmark.

**Presenter notes**
- Open with silence, two beats. Let the wordmark land.
- "Today I want to walk you through something I've been building for the last six months. It's called Ekana. The word means *one* — and that's exactly what it does."

**Why this slide**: Composure beats energy. Stillness signals authority.

---

## Slide 2 — The opening question

**On-screen**
> *What if every rupee donated to a temple in India was visible, accountable, and connected to the devotee who gave it?*

Subtext (smaller, ink-muted):
> *And what if every devotee in India had one place — not WhatsApp — to find, follow, and serve their temples?*

**Visual**
- Large serif headline, single column, generous white space.
- No imagery.

**Presenter notes**
- Read the question. Pause. Read the second.
- "I'm not asking rhetorically. I'm asking because right now, the answer to both is *nowhere*."
- "And I think that's the largest digital opportunity in India that nobody is building for. Let me show you why."

**Why this slide**: Sets the frame as a question, not a pitch. Invites them in.

---

## Slide 3 — The three crises

**On-screen**
> **Three crises. One platform.**

| | |
|---|---|
| **01 — Financial Opacity** | Hundreds of crores monthly flow through Indian temples. ~0% is digitally tracked. No audit trail. No projections. |
| **02 — Devotee Disconnection** | 130 crore Hindus. Zero platform. Community lives in WhatsApp forwards. |
| **03 — No Data Layer** | 5–10 lakh temples. No central database. No verified listings. No event schema. |

**Visual**
- Three-column grid, equal weight. Each column gets a hairline-saffron numeral.

**Presenter notes**
- "These three problems are usually treated separately. Finance is a CA's problem. Community is a Facebook problem. Data is a Google Maps problem."
- "I think they're the same problem, and they can only be solved together. You can't fix temple finance without temple identity. You can't build devotee community without verified temples. And you can't build a data layer without a reason for temples to maintain it."
- "Ekana solves all three at once."

**Why this slide**: Reframes scattered pain into one wedge. Sets up the platform argument.

---

## Slide 4 — The scale signal

**On-screen**
> **What's on the table.**

| Location | Monthly temple inflow | Digitisation today |
|---|---|---|
| ISKCON Ghaziabad (one temple) | ~₹5 Crore | 0% |
| Delhi (city estimate) | ₹25–30 Crore/month | 0% |
| ISKCON India network | 100+ temples | No central system |
| India total | 5–10 lakh temples | < 1% structured |

Footer:
> *Source: PRD v1, May 2026. Estimates based on ISKCON Ghaziabad internal numbers + RBI temple-receipts working group.*

**Visual**
- Clean table. Saffron used only for the "0%" / "< 1%" cells to anchor the eye.

**Presenter notes**
- "One temple. Five crore a month. In paper registers."
- "Multiply that across the ISKCON India network. Then across India. You're looking at a financial system the size of a mid-cap company that operates on Excel."
- "This is not a content problem. This is infrastructure."

**Why this slide**: Move from emotion (devotional) to evidence (scale). Earns the rest of the pitch.

---

## Slide 5 — The north star

**On-screen**
> *Every Hindu devotee in India has a single platform to discover, connect with, and contribute to their temples — while every temple trust has a centralised system to manage operations, finances, and community at scale.*

**Visual**
- Single block of serif, large, centered. Saffron quote marks (decorative).
- Below, in caption type: *— Ekana North Star · 2030 vision*

**Presenter notes**
- Read it slowly. Don't paraphrase.
- "This isn't a product spec. This is the destination. Everything we build is in service of that sentence."

**Why this slide**: Anchors decision-making for the rest of the room.

---

## Slide 6 — What Ekana is

**On-screen**
> **One platform. Two products. One shared foundation.**

**[Two-column visual]**

**DevoteConnect** *(B2C · Web + PWA)*
- Public-facing
- The spiritual social network
- Temple discovery · Event registration · Community · Donations · Seva tracking

**MandirOS** *(B2B · Web Admin)*
- Internal-facing
- The temple operating system
- Finance entry · Monthly dashboards · Event management · Role-gated org views

**Below both, centered:**
> *Powered by the Temple Data Repository — verified, structured, India-first.*

**Visual**
- Two columns, soft paper-raised cards. Vertical rule between. Foundation block beneath, gold-tinted.

**Presenter notes**
- "Think of it as Notion-meets-Stripe for temples on one side, and Calm-meets-Eventbrite for devotees on the other."
- "Same data. Two faces. The temple's daily work generates the public-facing reality. No duplicate entry, no synchronisation drift."

**Why this slide**: First clear product picture. Two-track architecture is the differentiator.

---

## Slide 7 — DevoteConnect, the devotee experience

**On-screen**
> **For the devotee.**
>
> *"Your digital mandir."*

Three image-cards (placeholder for screenshots):
1. **Discover** — temples near you, by deity, by event
2. **Register** — RSVP to aarti, retreats, festivals
3. **Contribute** — donate with UPI, receive 80G receipt instantly
4. **Track** — your Seva journey, levels, badges, history

Footer:
> *No friction. No noise. No WhatsApp.*

**Visual**
- Single hero phone mockup (PWA on Android) with three smaller secondary screens stepped behind it.
- Cream background, screens themselves have saffron CTAs visible.

**Presenter notes**
- "We're not replacing the temple visit. We're replacing the WhatsApp group, the spreadsheet of donations, and the missed festival post."
- "Phone-only signup. OTP. India numbers. Done in 40 seconds."
- "Every interaction earns Seva Points — not for prizes, but for a permanent, shareable spiritual identity card. We've designed this with Octalysis principles I've shipped in user platforms reaching tens of thousands of paying users."

**Why this slide**: Make the devotee experience tangible. Shows craft.

---

## Slide 8 — MandirOS, the temple's nervous system

**On-screen**
> **For the temple.**
>
> *Replace Excel with a system the treasurer can trust.*

Three feature cards:
1. **Log** — Daily income and expense, categorised
2. **See** — Monthly dashboard, category breakdown, trend
3. **Report** — Auto-generated PDF for trust + ISKCON HQ

Side panel — **Built for power users, designed for the older treasurer**:
- Sub-15-second entry per transaction
- 24-hour soft-delete window, never lose data
- Audit trail on every action

**Visual**
- Desktop screenshot mockup. Dashboard view, dense data, calm typography.
- Highlight one chart with a saffron callout pin.

**Presenter notes**
- "We designed MandirOS with Pandit Sharma in mind — a hypothetical 52-year-old treasurer who's been keeping accounts on paper for 20 years."
- "He doesn't want to learn Tally. He doesn't want to learn anything. He wants to stop reconciling at 11pm."
- "So we made each entry a 15-second action. And the monthly report is generated automatically — not requested, generated. He just downloads it."

**Why this slide**: Show empathy + craft for the *internal* user, who's usually ignored in slick demos.

---

## Slide 9 — Why now

**On-screen**
> **Four trends, converging.**

| | |
|---|---|
| **UPI ubiquity** | Donations under ₹2,000 cleared in 6 seconds. No PA license needed. |
| **Smartphone penetration** | 600M+ Indians on smartphones. Older devotee demographics finally online. |
| **Trust transparency demand** | Post-Sabarimala, post-Tirupati audit conversations — donors want receipts. |
| **AI codegen** | We can ship a multi-product platform with a small team in months, not years. |

**Visual**
- Two-by-two grid. Each cell with a single hairline icon.

**Presenter notes**
- "Five years ago, this couldn't be built. Now it can be — and someone will. We'd like that someone to be us, with ISKCON as the first temple partner."
- "And critically — we don't need a hundred engineers. AI-first development means a focused team can ship faster than a traditional shop with 5x the headcount."

**Why this slide**: Defends the timing. Defends the small-team thesis. Pre-empts "why not Google".

---

## Slide 10 — The pilot — ISKCON Ghaziabad, 90 days

**On-screen**
> **The pilot.**
>
> ISKCON Ghaziabad · 90 days · target start Aug 2026

**Two-column success criteria**

**Admin track**
- Temple fully onboarded on MandirOS
- 30+ consecutive days of finance entry
- First monthly dashboard auto-generated
- ISKCON HQ gets consolidated view

**User track**
- Temple listed publicly
- 500+ devotees onboarded
- 5+ events created, 200+ registrations
- 50+ donations · ₹2L+ flowing through platform
- 100+ daily active users

**Visual**
- Two-track timeline graphic. Saffron and gold lines running parallel across 90 days.

**Presenter notes**
- "These aren't aspirational. They're the threshold for calling the pilot a success."
- "If we hit these, ISKCON has a working, audited, single-temple system. If we miss them — by a meaningful margin — we've learned what the product actually needs to be."

**Why this slide**: Set explicit, falsifiable success criteria. Builds trust.

---

## Slide 11 — Roadmap

**On-screen**
> **From one pilot temple to India's temple operating system.**

| Phase | Window | Milestone |
|---|---|---|
| **Phase 1 — MVP** | Now → Nov 2026 | ISKCON Ghaziabad live on both tracks. Web-first. |
| **Phase 2 — Scale** | 3–9 months post-pilot | 10+ ISKCON temples. Mobile app. Full Seva engine. Org dashboard. |
| **Phase 3 — Expand** | 9–24 months | 100+ temples. Marketplace. Live darshan. Yatra tools. |
| **Phase 4 — Platform** | 24+ months | Compliance suite. Global ISKCON (600+ temples). Developer API. |

Footer:
> *2030 vision: infrastructure layer for 5 lakh+ temples in India.*

**Visual**
- Horizontal timeline with four nodes. Each node sized proportionally to scope.

**Presenter notes**
- "We're not going to ask you to bet on Phase 4 today. We're asking you to partner on Phase 1 — one temple, 90 days, low risk."
- "If Phase 1 works, Phase 2 onward is a conversation we have together."

**Why this slide**: Show range without overreaching the ask.

---

## Slide 12 — Revenue model evolution

**On-screen**
> **How Ekana sustains itself.**

| Phase | Revenue stream | Estimated potential |
|---|---|---|
| Phase 1 | None — proof phase | Investment phase |
| Phase 2 | Transaction cut on paid events (5–8%) | ₹2–5L/mo at 10 temples |
| Phase 2 | Aligned advertising (yatra, puja services) | ₹1–3L/mo |
| Phase 3 | MandirOS SaaS license per temple | ₹50L–1.5Cr/mo at 100 temples |
| Phase 3 | Marketplace GMV (prasad, kits) | ₹10–50L/mo |
| Phase 4 | Compliance suite (80G, audit) | ₹1–5Cr/mo |
| Phase 4 | Global ISKCON license | Multi-crore annual |

Footer:
> *Devotees pay nothing. Ever. Monetisation lives on the institutional side.*

**Visual**
- Table. Saffron used to highlight the "Phase 1 — None" cell to underline the investment posture.

**Presenter notes**
- "We're not monetising the devotee. They get the product for free, forever."
- "The temple side is where the model lives — and even there, we earn only after we've proven value."
- "Phase 1 is genuinely free for ISKCON Ghaziabad. We absorb the build cost. The exchange is data access, design partnership, and case-study rights."

**Why this slide**: Anchors the pricing posture. Pre-empts "what's the catch".

---

## Slide 13 — Why ISKCON first

**On-screen**
> **Why ISKCON. Why now.**

- **Scale signal** — 100+ temples in India, 600+ globally. Proof here = expansion thesis.
- **Operational maturity** — finance + community + events already structured.
- **Reputation** — design partner with credibility makes Phase 2 onboarding easier.
- **Network effect** — ISKCON's HQ visibility creates the multi-temple use case from day one.

Side note:
> *We approach as a design partner, not a vendor. ISKCON HQ has input on what we build for the network, and a permanent seat on the product council.*

**Visual**
- Four short bullets, generous white space. Single ISKCON honour-mark watermark at 4% opacity.

**Presenter notes**
- "We picked ISKCON because you're the only organisation in India that already operates as a network. You have a structure. You have head office. You have a feedback loop."
- "Most temples are atomic. ISKCON gives us a chance to test the org-dashboard layer that single-temple pilots can't."

**Why this slide**: Compliment them with evidence, not flattery. Show why they're strategically right for us — and we for them.

---

## Slide 14 — The team

**On-screen**
> **Built by Monolith Studio.**

**Jatin Kumar — Founder, Lead Product & Design**
- 9+ years designing real-money platforms, engagement systems, monetisation architecture
- Track record: PokerBoss (0→1 platform); PokerIntel (paid analytics, +20% retention); platform revenue uplift of +14% via gamified systems; scaled design teams from 2 → 10+ people; founded a studio with 20+ shipped clients
- Yale Psychology · CalArts UX/UI · Octalysis-certified gamification practitioner

**Built with AI-pair engineering**
- Modern AI codegen lets a focused team ship at 5–10× traditional studio velocity
- Smaller team, less coordination overhead, faster iteration

Advisors / partners — *to be added with ISKCON sign-off*

**Visual**
- Simple two-column: portrait left, credentials right. No logos clutter.

**Presenter notes**
- "I've spent the last decade building products where engagement and monetisation are deeply linked — and where trust is everything because real money flows through the system."
- "That's the same pattern temples need. I'm bringing those frameworks here, applied to a context that deserves them."

**Why this slide**: Establish authority without leaking confidential employer detail. Resume-level signal.

---

## Slide 15 — What we're asking ISKCON for

**On-screen**
> **The partnership.**

What we need from ISKCON Ghaziabad
- A signed MoU for the 90-day pilot
- A named admin contact (treasurer or community lead)
- Access to last 3 months of Excel data for migration
- Weekly 30-minute review for the duration of pilot
- 80G certificate + bank account for donation flow

What ISKCON gets
- Live, audited, MandirOS instance — yours forever
- Dedicated DevoteConnect surface for Ghaziabad temple
- Free for full 90 days
- Design partner input on every major product decision
- First-mover advantage in the ISKCON network when we scale

**Visual**
- Two-column. Left = "we need". Right = "you get". Equal visual weight.

**Presenter notes**
- "This is a fair exchange, not a discount. Your data, your weekly time, your trust — those are real costs. So is our build cost. We're putting both on the table."
- "If we hit the 90-day criteria, we have a conversation about expanding to more ISKCON temples and what that partnership looks like."

**Why this slide**: Explicit ask. Symmetric. No ambiguity.

---

## Slide 16 — Risks + mitigations (honest)

**On-screen**
> **What could go wrong. What we're doing about it.**

| Risk | Mitigation |
|---|---|
| Temple admin doesn't adopt (Excel habit) | 15-second entry UX + weekly review + on-site training |
| Donation compliance issue (80G, FCRA) | Legal counsel pre-launch · only Indian payments at MVP · 80G receipt audit |
| Community wall toxicity | Temple admin moderation + platform escalation + rate limits |
| Data sovereignty | All PII + financial in India (Supabase Mumbai) · no foreign replication |
| Solo founder risk | Modular monorepo · documented APIs · contract dev backup pre-identified |
| ISKCON pilot stalls | Three other temple conversations underway as fallback |

**Visual**
- Two-column table. No saffron on risks (keep tone honest). Slate-only.

**Presenter notes**
- "I'd rather tell you these risks now than have you discover them in week 3. None of them are show-stoppers — but ignoring them would be."
- "The biggest one is the first: behaviour change. That's why we built the entry UX for 15 seconds, not 60."

**Why this slide**: Honesty is differentiating. Most pitches hide this slide.

---

## Slide 17 — Why this matters (close)

**On-screen**
> *In ten years, India's temple ecosystem will be digitised. The only question is whether it happens as a fragmented set of vendor tools and SaaS bills, or as one trusted, devotional infrastructure.*
>
> *We'd like to build the second version. With you.*

**Visual**
- Single block of serif. Generous white space. Saffron underline beneath.
- Optional: hairline yantra at the bottom-right corner, very faint.

**Presenter notes**
- Don't summarise. Let it land. Look up.
- "I'd love to talk about what next steps look like."

**Why this slide**: Vision close. No CTA noise. The CTA is the conversation that follows.

---

## Slide 18 — Next steps + contact

**On-screen**
> **Where we go from here.**

1. ISKCON Ghaziabad sign-off on MoU (Week 1)
2. Admin contact assigned + data sample shared (Week 2)
3. Build kickoff (Week 3)
4. Pilot live (Week 11)

**Contact**
> Jatin Kumar
> jatin.sharma@aceguardian.co
> Monolith Studio · ekana.in (early-access)

**Visual**
- Numbered list. Single saffron CTA-styled box at bottom for contact.

**Presenter notes**
- "If you'd like to think on it, I'll send a written summary by EOD."
- "If you'd like to move forward, we can sketch the MoU in this room."

**Why this slide**: Make next step concrete and immediate.

---

## Appendix — slides we'll have ready but won't show unless asked

| App. # | Topic | When to use |
|---|---|---|
| A1 | Detailed data architecture diagram | If asked about data sovereignty / security |
| A2 | Sample Monthly Report PDF | If asked "what will I actually receive" |
| A3 | Devotee onboarding screen sequence | If asked about UX |
| A4 | Compliance posture — 80G / FCRA / GST | If lawyer/accountant in the room |
| A5 | Phase 2 mobile mockups | If asked about app |
| A6 | Cross-temple Org Dashboard mockup | If ISKCON HQ in the room |
| A7 | Pricing detail for Phase 2 onward | If asked about contract terms |
| A8 | Letter of intent template | If they say yes in the room |

---

## Delivery notes for Jatin

- **Pace** — 60–75 seconds per main slide. 10 seconds of silence between slides 5 and 6, and between 16 and 17. Silence does the work.
- **Reading from the slide** — never read full sentences off the screen. Read the *headline*, paraphrase the body. Eye contact > screen.
- **The hard questions** — if they ask "have you built this before?", answer: "Not this exact product. But every system on this slide — engagement, monetisation, dashboards, gamification — I've shipped in production with hundreds of thousands of users."
- **The price question** — if "how much for Phase 2": *"Let's get through Phase 1 first. The pricing conversation happens with data on the table, not before."* Voss no-orientation.
- **The Hindi question** — if asked: "English UI at MVP, Hindi shipped within the first 6 weeks of pilot. Bilingual by week 12."
- **Mode** — Strategic Design Director, not Studio Operator. They're not buying a service, they're partnering on a thesis.

---

## Open decisions before this deck is presented

| OD | Decision | Why it blocks deck |
|---|---|---|
| OD-04 | Domain choice | Slide 18 contact line |
| OD-08 | Brand identity (wordmark, color refinement) | Slide 1 + all visual treatment |
| OD-03 | Solo or co-founder | Slide 14 team |
| OD-05 | Marketing budget mention | If they ask about reach beyond ISKCON, need a number |

---

## Changelog

- **17 May 2026 — v1.0** First draft, 18 slides + appendix + delivery notes. Audience scoped to ISKCON Ghaziabad trust + ISKCON HQ. Tone: restrained, evidence-led. Built around the design-partner ask (not vendor pitch).
