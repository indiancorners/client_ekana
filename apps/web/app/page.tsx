import type { Metadata } from 'next'
import { WaitlistForm } from '@/components/WaitlistForm'

export const metadata: Metadata = {
  title: 'EKANA — Temple infrastructure for India',
  description:
    'EKANA connects temples with their devotees and gives temple administrators the tools to run without friction. Piloting with ISKCON Ghaziabad, August 2026.',
}

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          {/* Eyebrow pill */}
          <div className="mb-8">
            <span className="inline-flex items-center rounded-pill bg-saffron-100 px-4 py-1.5 text-[13px] font-medium text-saffron-700">
              Now piloting with ISKCON Ghaziabad
            </span>
          </div>

          {/* H1 */}
          <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.08] tracking-tight max-w-3xl mb-6">
            The operating layer
            <br />
            India&rsquo;s temples deserve.
          </h1>

          {/* Subhead */}
          <p className="text-[18px] md:text-xl text-ink-muted max-w-xl leading-relaxed mb-10">
            EKANA connects temples with their devotees and gives administrators the tools to run without friction — finance, events, community, and more.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/#access"
              className="inline-flex items-center rounded-pill bg-saffron-500 hover:bg-saffron-600 text-paper px-7 py-3 text-[15px] font-medium transition-colors"
            >
              Request early access
            </a>
            <a
              href="/#products"
              className="inline-flex items-center rounded-pill border border-rule bg-paper-raised hover:bg-paper-sunken text-ink px-7 py-3 text-[15px] font-medium transition-colors"
            >
              See how it works ↓
            </a>
          </div>

          {/* Hero image placeholder */}
          <div className="mt-16 w-full aspect-video bg-paper-sunken rounded-xl flex items-center justify-center">
            <span className="text-ink-faint text-sm text-center px-6">
              Hero photography — ISKCON Ghaziabad [coming post-MoU]
            </span>
          </div>
        </div>
      </section>

      {/* ── Product Reveal ───────────────────────────────────────────────── */}
      <section id="products" className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          {/* Eyebrow */}
          <p className="text-[13px] font-medium text-ink-muted uppercase tracking-wider mb-4">
            One platform. Two products.
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-ink mb-14 max-w-xl leading-tight">
            Built for both sides of devotion.
          </h2>

          {/* 2-card grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Card 1 — DevoteConnect */}
            <div className="bg-paper-raised rounded-xl shadow-sm border border-rule p-8 flex flex-col">
              <span className="text-[12px] font-medium text-saffron-700 uppercase tracking-wider mb-5">
                For devotees
              </span>
              <h3 className="font-display text-2xl md:text-3xl text-ink mb-4 leading-snug">
                Find your temple. Follow its story.
              </h3>
              <p className="text-[16px] text-ink-muted leading-relaxed mb-8 flex-1">
                Discover temples near you, register for events, offer your Seva, and stay connected with the community — all in one place.
              </p>
              <a href="/devotees" className="text-[15px] text-saffron-700 hover:text-saffron-500 font-medium transition-colors">
                See DevoteConnect →
              </a>
            </div>

            {/* Card 2 — MandirOS */}
            <div className="bg-paper-raised rounded-xl shadow-sm border border-rule p-8 flex flex-col">
              <span className="text-[12px] font-medium text-saffron-700 uppercase tracking-wider mb-5">
                For temples
              </span>
              <h3 className="font-display text-2xl md:text-3xl text-ink mb-4 leading-snug">
                Run your mandir with clarity.
              </h3>
              <p className="text-[16px] text-ink-muted leading-relaxed mb-8 flex-1">
                Daily finance entry, monthly dashboards, event management, and role-gated access — so your team can focus on service, not spreadsheets.
              </p>
              <a href="/temples" className="text-[15px] text-saffron-700 hover:text-saffron-500 font-medium transition-colors">
                See MandirOS →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pilot Teaser ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="max-w-2xl">
            <span className="text-[12px] font-medium text-saffron-700 uppercase tracking-wider mb-5 block">
              Pilot
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-ink mb-6 leading-tight">
              Starting in Ghaziabad.
            </h2>
            <p className="text-[17px] text-ink-muted leading-relaxed mb-8">
              EKANA&rsquo;s first 90-day pilot runs with ISKCON Ghaziabad — one of India&rsquo;s most active temple communities. We are testing every assumption before we scale.
            </p>
            <a href="/pilot" className="text-[15px] text-saffron-700 hover:text-saffron-500 font-medium transition-colors">
              Read the pilot story →
            </a>
          </div>
        </div>
      </section>

      {/* ── Trust Signals ────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid md:grid-cols-3 gap-10 md:gap-16 mb-10">
            {/* Stat 1 */}
            <div>
              <p className="font-display text-5xl md:text-7xl text-ink">5 lakh+</p>
              <p className="text-[15px] text-ink-muted mt-2">temples in India</p>
            </div>
            {/* Stat 2 */}
            <div>
              <p className="font-display text-5xl md:text-7xl text-ink">₹2,000+ Cr</p>
              <p className="text-[15px] text-ink-muted mt-2">in annual donations across India</p>
            </div>
            {/* Stat 3 */}
            <div>
              <p className="font-display text-5xl md:text-7xl text-ink">0</p>
              <p className="text-[15px] text-ink-muted mt-2">with a connected operating system — until now</p>
            </div>
          </div>
          <p className="text-[13px] text-ink-muted italic max-w-2xl">
            These are industry estimates based on government and sector data. EKANA is validating every assumption through the Ghaziabad pilot.
          </p>
        </div>
      </section>

      {/* ── Early Access ─────────────────────────────────────────────────── */}
      <section id="access" className="py-20 md:py-28 bg-ink">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-4xl md:text-5xl text-ink-on-dark mb-4 leading-tight">
              Be among the first.
            </h2>
            <p className="text-[17px] text-ink-on-dark opacity-70 max-w-lg mx-auto leading-relaxed">
              Whether you run a temple or visit one — tell us who you are and we will be in touch.
            </p>
          </div>
          <div className="max-w-lg mx-auto">
            <div className="bg-paper-raised rounded-xl p-8">
              <WaitlistForm mode="toggle" darkBg />
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder Note ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="font-display text-7xl leading-none text-gold-700 -mb-4 select-none">
              &ldquo;
            </div>
            <blockquote className="font-display text-xl md:text-2xl text-ink italic leading-relaxed mb-6">
              I have watched temples manage their finances in notebooks, their events on WhatsApp, and their communities on faith alone. EKANA is the infrastructure layer they never had.
            </blockquote>
            <p className="text-sm text-ink-muted">
              — Jatin Kumar, Founder, Monolith Studio
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
