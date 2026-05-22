import type { Metadata } from 'next'
import { WaitlistForm } from '@/components/WaitlistForm'

export const metadata: Metadata = {
  title: 'MandirOS — EKANA for temples',
}

export default function TemplesPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="font-display text-sm tracking-tight text-ink-muted mb-5">
            EKANA / MandirOS
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.08] tracking-tight max-w-3xl mb-6">
            The admin tools your temple actually needs.
          </h1>
          <p className="text-[18px] md:text-xl text-ink-muted max-w-xl leading-relaxed mb-10">
            MandirOS is a purpose-built operating system for temple management — finance, events, community, and reporting in one place. No spreadsheets. No WhatsApp chains.
          </p>
          <a
            href="#request"
            className="inline-flex items-center rounded-pill bg-saffron-500 hover:bg-saffron-600 text-paper px-7 py-3 text-[15px] font-medium transition-colors"
          >
            Request for my temple
          </a>
        </div>
      </section>

      {/* ── Pain Points ──────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="font-display text-4xl md:text-5xl text-ink mb-12 max-w-xl leading-tight">
            Sound familiar?
          </h2>

          <div className="flex flex-col gap-6 max-w-2xl">
            <div className="border-l-[3px] border-gold-100 pl-5 py-2">
              <p className="text-[18px] text-ink leading-relaxed">
                End-of-month finance reconciliation takes two volunteers and most of a Sunday.
              </p>
            </div>
            <div className="border-l-[3px] border-gold-100 pl-5 py-2">
              <p className="text-[18px] text-ink leading-relaxed">
                Event registrations managed in a WhatsApp group nobody can find three months later.
              </p>
            </div>
            <div className="border-l-[3px] border-gold-100 pl-5 py-2">
              <p className="text-[18px] text-ink leading-relaxed">
                The trust chairman asks for a monthly report. It takes four days to prepare.
              </p>
            </div>
          </div>

          <p className="text-[14px] text-ink-muted italic mt-10 max-w-xl">
            MandirOS is built around these three problems. Nothing more, nothing less at launch.
          </p>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="font-display text-4xl md:text-5xl text-ink mb-14 max-w-xl leading-tight">
            What MandirOS gives you.
          </h2>

          {/* Row 1 — 3 cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">Every rupee, where it belongs.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                Categorised daily income and expense entry. Bhog. Dakshina. Aarti collection. Donations. Each line item assigned, dated, and saved.
              </p>
            </div>
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">One-click monthly report.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                End-of-month summaries, export-ready PDFs, and CSV exports for your accountant — generated automatically from your daily entries.
              </p>
            </div>
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">Events, without the WhatsApp group.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                Create events, open registrations, send confirmations via email and SMS. The full cycle, without five separate tools.
              </p>
            </div>
          </div>

          {/* Row 2 — 2 cards, centred */}
          <div className="grid md:grid-cols-2 gap-6 md:max-w-[calc(66.666%+12px)] mx-auto">
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">Your temple&rsquo;s official channel.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                Post updates. Share announcements. Moderate responses. One place your community knows to look.
              </p>
            </div>
            <div className="bg-paper-raised rounded-xl border border-rule shadow-sm p-8">
              <h3 className="font-display text-2xl text-ink mb-3">The right people see the right things.</h3>
              <p className="text-[16px] text-ink-muted leading-relaxed">
                Trustees see the full picture. Volunteers see their section. No shared spreadsheet passwords. No accidental deletes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pilot Metrics ────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="font-display text-4xl md:text-5xl text-ink mb-6 leading-tight">
            What we are trying to prove.
          </h2>
          <p className="text-[17px] text-ink-muted leading-relaxed mb-12 max-w-2xl">
            We will not claim efficiency numbers we have not measured. Here is what we are tracking in the ISKCON Ghaziabad pilot:
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <div className="bg-paper-raised rounded-xl shadow-sm p-6">
              <p className="font-display text-xl text-ink mb-2">Admin time saved</p>
              <p className="text-[15px] text-ink-muted leading-relaxed">
                Hours per month on finance reconciliation and reporting — before vs. after
              </p>
            </div>
            <div className="bg-paper-raised rounded-xl shadow-sm p-6">
              <p className="font-display text-xl text-ink mb-2">Daily entry rate</p>
              <p className="text-[15px] text-ink-muted leading-relaxed">
                % of daily finance entries completed within 24 hours of transaction
              </p>
            </div>
            <div className="bg-paper-raised rounded-xl shadow-sm p-6">
              <p className="font-display text-xl text-ink mb-2">Event completion</p>
              <p className="text-[15px] text-ink-muted leading-relaxed">
                % of event registration cycles completed without WhatsApp fallback
              </p>
            </div>
            <div className="bg-paper-raised rounded-xl shadow-sm p-6">
              <p className="font-display text-xl text-ink mb-2">Admin satisfaction</p>
              <p className="text-[15px] text-ink-muted leading-relaxed">
                NPS-equivalent score at 30, 60, and 90 days
              </p>
            </div>
          </div>

          <p className="text-[13px] text-ink-muted italic">
            Results published after the 90-day pilot. No earlier.
          </p>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section id="request" className="py-20 md:py-28 bg-ink">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-4xl md:text-5xl text-ink-on-dark mb-4 leading-tight">
              Interested in piloting MandirOS at your temple?
            </h2>
            <p className="text-[17px] text-ink-on-dark opacity-70 max-w-lg mx-auto leading-relaxed">
              We are onboarding 3–5 temple partners after the Ghaziabad pilot. Tell us about your temple and we will be in touch.
            </p>
          </div>
          <div className="max-w-md mx-auto">
            <div className="bg-paper-raised rounded-xl p-8">
              <WaitlistForm mode="temple_admin" darkBg />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
