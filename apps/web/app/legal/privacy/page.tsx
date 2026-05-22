import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — EKANA',
}

const LAST_UPDATED = '18 May 2026'

export default function PrivacyPage() {
  return (
    <article>
      <h1 className="font-display text-4xl md:text-5xl text-ink leading-tight mb-3">
        Privacy Policy
      </h1>
      <p className="text-sm text-ink-muted mb-10">Last updated: {LAST_UPDATED}</p>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">What we collect</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [Section content pending legal counsel — OD-02. Plain English, no legalese. See TASKS.md for status.]
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">How we use it</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [Section content pending legal counsel — OD-02. Plain English, no legalese. See TASKS.md for status.]
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">Who we share it with</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [Section content pending legal counsel — OD-02. Plain English, no legalese. See TASKS.md for status.]
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">Your rights</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [Section content pending legal counsel — OD-02. Plain English, no legalese. See TASKS.md for status.]
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">Cookies</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [Section content pending legal counsel — OD-02. Plain English, no legalese. See TASKS.md for status.]
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">Contact us</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [Section content pending legal counsel — OD-02. Plain English, no legalese. See TASKS.md for status.]
        </p>
      </section>
    </article>
  )
}
