import Link from 'next/link'

const productLinks = [
  { href: '/devotees', label: 'For Devotees' },
  { href: '/temples', label: 'For Temples' },
]
const companyLinks = [
  { href: '/pilot', label: 'Pilot' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]
const legalLinks = [
  { href: '/legal/privacy', label: 'Privacy' },
  { href: '/legal/terms', label: 'Terms' },
  { href: '/legal/refund', label: 'Refund' },
  { href: '/legal/compliance', label: 'Compliance' },
]

export function Footer() {
  return (
    <footer className="bg-paper-raised border-t border-rule mt-24">
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand col */}
          <div className="md:col-span-1">
            <p className="font-display text-[20px] text-ink tracking-[-0.025em] uppercase leading-none mb-3">
              EKANA
            </p>
            <p className="text-[14px] text-ink-muted leading-relaxed mb-4">
              The operating layer<br />for India's temples.
            </p>
            <p className="text-[13px] text-ink-muted">
              Built by Monolith Studio.
            </p>
          </div>

          {/* Product col */}
          <div>
            <p className="text-[13px] font-medium text-ink uppercase tracking-[0.05em] mb-4">
              Product
            </p>
            <ul className="flex flex-col gap-2">
              {productLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[14px] text-ink-muted hover:text-ink transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company col */}
          <div>
            <p className="text-[13px] font-medium text-ink uppercase tracking-[0.05em] mb-4">
              Company
            </p>
            <ul className="flex flex-col gap-2">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[14px] text-ink-muted hover:text-ink transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal col */}
          <div>
            <p className="text-[13px] font-medium text-ink uppercase tracking-[0.05em] mb-4">
              Legal
            </p>
            <ul className="flex flex-col gap-2">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[14px] text-ink-muted hover:text-ink transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[13px] text-ink-muted">
            © 2026 EKANA · Monolith Studio · hello@ekana.in
          </p>
          {/* LinkedIn placeholder */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-ink-muted hover:text-ink transition-colors"
          >
            LinkedIn →
          </a>
        </div>
      </div>
    </footer>
  )
}
