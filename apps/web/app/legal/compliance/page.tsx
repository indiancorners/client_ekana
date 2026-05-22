import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Compliance — EKANA',
}

const LAST_UPDATED = '18 May 2026'

export default function CompliancePage() {
  return (
    <article>
      <h1 className="font-display text-4xl md:text-5xl text-ink leading-tight mb-3">
        Compliance
      </h1>
      <p className="text-sm text-ink-muted mb-10">Last updated: {LAST_UPDATED}</p>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">80G donation receipts</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [Section content pending legal counsel — OD-02. Plain English, no legalese. See TASKS.md for status.]
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">Data residency</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          All user data is stored in India. EKANA uses Supabase hosted on AWS ap-south-1 (Mumbai). No personal data leaves Indian jurisdiction.{' '}
          [Further detail pending legal counsel — OD-02. See TASKS.md for status.]
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">DPDPA compliance</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [Section content pending legal counsel — OD-02. Plain English, no legalese. See TASKS.md for status.]
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl text-ink mb-3">Grievance officer</h2>
        <p className="text-[16px] text-ink-muted leading-relaxed">
          [NAME] — [EMAIL] — INSERT BEFORE LAUNCH.{' '}
          [Section content pending legal counsel — OD-02. See TASKS.md for status.]
        </p>
      </section>
    </article>
  )
}
