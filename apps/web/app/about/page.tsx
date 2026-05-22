import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About — EKANA',
}

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.08] tracking-tight max-w-3xl mb-6">
            Built by one person. Designed for many.
          </h1>
          <p className="text-[18px] md:text-xl text-ink-muted max-w-xl leading-relaxed">
            EKANA is a Monolith Studio product. We design and build infrastructure for industries that have been underserved by technology.
          </p>
        </div>
      </section>

      {/* ── Founder ──────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="flex flex-col md:flex-row gap-10 items-start max-w-3xl">
            {/* Avatar placeholder */}
            <div className="w-[120px] h-[120px] rounded-full bg-paper-sunken border border-rule flex items-center justify-center flex-shrink-0">
              <span className="text-ink-faint text-xs text-center px-2">Photo</span>
            </div>

            {/* Bio */}
            <div className="flex-1">
              <h2 className="font-display text-2xl text-ink mb-1">Jatin Kumar</h2>
              <p className="text-[15px] text-ink-muted mb-4">Founder, Monolith Studio</p>
              <p className="text-[16px] text-ink-muted leading-relaxed mb-6">
                Lead product and game designer with 9+ years across real-money gaming, healthcare technology, and now devotional infrastructure. Previously at PokerBaazi (World Poker Tour) and Redcliffe Labs.
              </p>

              {/* Pull quote */}
              <div className="border-l-2 border-gold-100 pl-5 mt-4">
                <p className="font-display text-lg text-ink italic leading-relaxed">
                  &ldquo;I come from industries where every feature either retains a user or loses one. That discipline belongs in temple technology.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Thesis ───────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl text-ink mb-8 leading-tight">
              Why temples.
            </h2>
            <p className="text-[17px] text-ink-muted leading-relaxed mb-6">
              India has 5 lakh+ active temples. Most are run by volunteers — dedicated people with notebooks, WhatsApp, and Excel sheets. The tools were not built for the scale of devotion they serve.
            </p>
            <p className="text-[17px] text-ink-muted leading-relaxed">
              EKANA is not a prayer app. It is an operating system — the quiet layer that lets temples and devotees do their actual work without friction. We are starting with one temple, in Ghaziabad, in August 2026.
            </p>
          </div>
        </div>
      </section>

      {/* ── Studio ───────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-t border-rule">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-xl text-ink mb-4">About Monolith Studio.</h2>
            <p className="text-[16px] text-ink-muted leading-relaxed mb-4">
              Monolith Studio is a design and product studio. We take on 3–5 projects per year. EKANA is our first owned product.
            </p>
            <a
              href="#"
              className="text-[15px] text-ink-muted hover:text-ink transition-colors"
            >
              monolithstudio.co →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
