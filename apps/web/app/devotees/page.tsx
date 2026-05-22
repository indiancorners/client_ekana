import type { Metadata } from 'next'
import { WaitlistForm } from '@/components/WaitlistForm'

export const metadata: Metadata = {
  title: 'DevoteConnect — EKANA for devotees',
}

export default function DevoteesPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="font-display text-sm tracking-tight text-ink-muted mb-5">
            EKANA / DevoteConnect
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.08] tracking-tight max-w-2xl mb-6">
            Your temple, in your pocket.
          </h1>
          <p className="text-[18px] md:text-xl text-ink-muted max-w-xl leading-relaxed mb-10">
            DevoteConnect brings every temple you love into one place — so you never miss an event, a Seva opportunity, or a moment of community.
          </p>
          <a
            href="#waitlist"
            className="inline-flex items-center rounded-pill bg-saffron-500 hover:bg-saffron-600 text-paper px-7 py-3 text-[15px] font-medium transition-colors"
          >
            Join the waitlist
          </a>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="font-display text-4xl md:text-5xl text-ink mb-14 max-w-xl leading-tight">
            What DevoteConnect gives you.
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {/* Discover */}
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">Find temples near you.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                Search by location, tradition, or upcoming event. Verified listings. Accurate schedules.
              </p>
            </div>

            {/* Follow */}
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">Follow your temples.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                Aarti times. Festival updates. New events. Get notified when your temple posts — not when an algorithm decides.
              </p>
            </div>

            {/* Offer Seva */}
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">Offer your Seva.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                Contribute digitally. Every offering tracked, every receipt delivered. UPI-native, Razorpay-powered.
              </p>
            </div>

            {/* Connect */}
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">Join the community.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                Each temple has its own wall. Share Darshan photos, ask questions, and attend events together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Seva Points ──────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-saffron-50">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl text-ink mb-6 leading-tight">
              Track your journey.
            </h2>
            <p className="text-[17px] text-ink-muted leading-relaxed mb-6">
              Every Seva you offer on DevoteConnect earns Seva Points — a record of your practice, not a game mechanic. Track your giving over time. Honor your intention.
            </p>
            <p className="text-[14px] text-ink-muted italic">
              Seva Points are a record, not a currency. They cannot be redeemed and cannot be spent.
            </p>
          </div>
        </div>
      </section>

      {/* ── Waitlist CTA ─────────────────────────────────────────────────── */}
      <section id="waitlist" className="py-20 md:py-28 bg-ink">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-4xl md:text-5xl text-ink-on-dark mb-4 leading-tight">
              DevoteConnect launches with ISKCON Ghaziabad.
            </h2>
            <p className="text-[17px] text-ink-on-dark opacity-70 max-w-lg mx-auto leading-relaxed">
              Pilot starts August 2026. Join the waitlist to get early access when we open to your city.
            </p>
          </div>
          <div className="max-w-md mx-auto">
            <div className="bg-paper-raised rounded-xl p-8">
              <WaitlistForm mode="devotee" darkBg />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
