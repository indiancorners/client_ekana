'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/devotees', label: 'For Devotees' },
  { href: '/temples', label: 'For Temples' },
  { href: '/pilot', label: 'Pilot' },
  { href: '/about', label: 'About' },
]

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] bg-paper transition-shadow duration-200 ${
          scrolled ? 'shadow-sm border-b border-rule' : ''
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-6 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-[22px] text-ink tracking-[-0.025em] uppercase leading-none"
          >
            EKANA
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] transition-colors duration-150 ${
                  pathname === link.href
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/#access"
            className="hidden md:inline-flex items-center px-5 py-2 rounded-pill bg-saffron-500 text-paper text-[14px] font-medium transition-colors hover:bg-saffron-600"
          >
            Request access
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] w-8 h-8 items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span
              className={`block w-5 h-[1.5px] bg-ink transition-all duration-200 ${
                menuOpen ? 'translate-y-[6.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-ink transition-all duration-200 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-ink transition-all duration-200 ${
                menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Spacer */}
      <div className="h-16" />

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[99] bg-paper flex flex-col pt-16">
          <nav className="flex flex-col px-6 pt-8 gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[20px] font-display text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="px-6 mt-10">
            <Link
              href="/#access"
              className="flex items-center justify-center w-full px-5 py-3 rounded-pill bg-saffron-500 text-paper text-[15px] font-medium"
            >
              Request access
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
