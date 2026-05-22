'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const legalPages = [
  { href: '/legal/privacy', label: 'Privacy Policy' },
  { href: '/legal/terms', label: 'Terms of Service' },
  { href: '/legal/refund', label: 'Refund Policy' },
  { href: '/legal/compliance', label: 'Compliance' },
]

export function LegalSidebar() {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop sticky sidebar */}
      <nav className="hidden md:block w-52 flex-shrink-0">
        <ul className="sticky top-24 flex flex-col gap-1">
          {legalPages.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className={`block px-3 py-2 rounded-md text-[14px] transition-colors ${
                  pathname === p.href
                    ? 'bg-saffron-50 text-saffron-700 font-medium'
                    : 'text-ink-muted hover:text-ink hover:bg-paper-sunken'
                }`}
              >
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile horizontal tabs */}
      <nav className="md:hidden mb-8 -mx-6 px-6 overflow-x-auto">
        <ul className="flex gap-1 border-b border-rule pb-0 min-w-max">
          {legalPages.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className={`block px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors ${
                  pathname === p.href
                    ? 'border-saffron-500 text-saffron-700'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
