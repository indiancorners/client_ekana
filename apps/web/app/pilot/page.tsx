import type { Metadata } from 'next'
import { PilotSubscriberForm } from '@/components/PilotSubscriberForm'

export const metadata: Metadata = {
  title: 'EKANA Pilot — ISKCON Ghaziabad, August 2026',
}

export default function PilotPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-8">
            <span className="inline-flex items-center rounded-pill bg-saffron-100 px-4 py-1.5 text-[13px] font-medium text-saffron-700">
              Pilot — August 2026
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.08] tracking-tight mb-8">
            <span className="block">90 days.</span>
            <span className="block">One temple.</span>
            <span className="block">Everything on the line.</span>
          </h1>

          <p className="text-[18px] md:text-xl text-ink-muted max-w-xl leading-relaxed">
            EKANA&rsquo;s first pilot runs with ISKCON Ghaziabad — one of India&rsquo;s most active temple communities. We are testing every feature, measuring every claim, and publishing what we learn.
          </p>
        </div>
      </section>

      {/* ── The Partner ──────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="font-display text-4xl md:text-5xl text-ink mb-12 leading-tight">
            The partner.
          </h2>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* Image placeholder */}
            <div className="w-full md:w-1/2 h-64 bg-paper-sunken rounded-xl border border-rule flex items-center justify-center flex-shrink-0">
              <span className="text-ink-faint text-sm text-center px-6">
                [PLACEHOLDER — ISKCON Ghaziabad photo]
              </span>
            </div>
            {/* Description */}
            <div className="flex-1">
              <p className="text-[16px] text-ink-muted italic leading-relaxed">
                [PLACEHOLDER — ISKCON Ghaziabad description, weekly footfall, registered devotees, annual Seva volume. Replace once MoU is signed.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We're Testing ───────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="font-display text-4xl md:text-5xl text-ink mb-14 leading-tight">
            What we are testing.
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* DevoteConnect */}
            <div className="bg-paper-raised border border-rule rounded-xl p-8 shadow-sm">
              <h3 className="font-display text-2xl text-ink mb-6">DevoteConnect</h3>
              <ul className="flex flex-col gap-3">
                {[
                  'Temple discovery and profile verification',
                  'Event registration (Janmashtami 2026 as first live event target)',
                  'First live donation processed via Razorpay UPI',
                  'Community wall engagement rate',
                  'Devotee retention at 30 and 60 days',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] text-ink-muted leading-relaxed">
                    <span className="text-saffron-500 mt-0.5 flex-shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* MandirOS */}
            <div className="bg-paper-raised border border-rule rounded-xl p-8 shadow-sm">
              <h3 className="font-display text-2xl text-ink mb-6">MandirOS</h3>
              <ul className="flex flex-col gap-3">
                {[
                  'Daily finance entry adoption rate',
                  'First automated monthly report generation',
                  'Event management — end-to-end, one full event',
                  'Role access setup for three admin roles',
                  'Admin satisfaction at 30, 60, and 90 days',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] text-ink-muted leading-relaxed">
                    <span className="text-saffron-500 mt-0.5 flex-shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="font-display text-4xl md:text-5xl text-ink mb-16 leading-tight">
            The timeline.
          </h2>

          {/* Desktop: horizontal. Mobile: vertical. */}
          <div className="flex flex-col md:flex-row items-start md:items-stretch gap-0">
            {/* Node 1 */}
            <div className="flex md:flex-col items-start md:items-center gap-4 md:gap-0 flex-1">
              <div className="flex md:flex-col items-center md:w-full">
                <div className="w-4 h-4 rounded-full bg-saffron-500 flex-shrink-0 mt-1 md:mt-0" />
                {/* Connector — vertical on mobile */}
                <div className="w-px md:w-full h-full md:h-px bg-rule md:my-0 my-0 mx-auto flex-1 md:flex-none md:mt-4 hidden md:block" />
              </div>
              <div className="md:text-center md:pt-6 pb-8 md:pb-0">
                <p className="text-[12px] font-medium text-ink-muted uppercase tracking-wider mb-1">Weeks 1–2</p>
                <p className="font-display text-xl text-ink mb-2">Setup</p>
                <p className="text-[15px] text-ink-muted leading-relaxed max-w-[200px]">
                  Accounts created, data migrated, admin team trained
                </p>
              </div>
            </div>

            {/* Connector line — desktop only */}
            <div className="hidden md:flex items-center flex-1 px-4">
              <div className="h-px bg-rule w-full" />
            </div>
            {/* Connector — mobile vertical */}
            <div className="md:hidden w-px h-8 bg-rule ml-[7px] mb-4" />

            {/* Node 2 */}
            <div className="flex md:flex-col items-start md:items-center gap-4 md:gap-0 flex-1">
              <div className="flex md:flex-col items-center md:w-full">
                <div className="w-4 h-4 rounded-full bg-saffron-500 flex-shrink-0 mt-1 md:mt-0" />
                <div className="hidden md:block w-full h-px bg-rule md:mt-4" />
              </div>
              <div className="md:text-center md:pt-6 pb-8 md:pb-0">
                <p className="text-[12px] font-medium text-ink-muted uppercase tracking-wider mb-1">Weeks 3–10</p>
                <p className="font-display text-xl text-ink mb-2">Active pilot</p>
                <p className="text-[15px] text-ink-muted leading-relaxed max-w-[200px]">
                  Both products running. Daily check-ins. Bugs fixed in real-time.
                </p>
              </div>
            </div>

            {/* Connector — desktop */}
            <div className="hidden md:flex items-center flex-1 px-4">
              <div className="h-px bg-rule w-full" />
            </div>
            {/* Connector — mobile */}
            <div className="md:hidden w-px h-8 bg-rule ml-[7px] mb-4" />

            {/* Node 3 */}
            <div className="flex md:flex-col items-start md:items-center gap-4 md:gap-0 flex-1">
              <div className="flex md:flex-col items-center md:w-full">
                <div className="w-4 h-4 rounded-full bg-saffron-500 flex-shrink-0 mt-1 md:mt-0" />
              </div>
              <div className="md:text-center md:pt-6">
                <p className="text-[12px] font-medium text-ink-muted uppercase tracking-wider mb-1">Weeks 11–12</p>
                <p className="font-display text-xl text-ink mb-2">Review + report</p>
                <p className="text-[15px] text-ink-muted leading-relaxed max-w-[200px]">
                  Metrics compiled. Findings published. Phase 2 partner list opens.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Follow the Pilot ─────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-paper-sunken">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl text-ink mb-6 leading-tight">
              Follow the pilot.
            </h2>
            <p className="text-[17px] text-ink-muted leading-relaxed mb-10">
              We are publishing findings monthly during the pilot. Sign up to receive the full report when it is done.
            </p>
            <PilotSubscriberForm />
            <p className="text-[14px] text-ink-muted mt-6">
              Want to pilot at your temple?{' '}
              <a href="/temples#request" className="text-saffron-700 hover:text-saffron-500 transition-colors">
                Get in touch →
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
