import type { Metadata } from 'next'
import { Source_Serif_4, Inter } from 'next/font/google'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import './globals.css'

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-source-serif',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'EKANA — Temple infrastructure for India',
    template: '%s — EKANA',
  },
  description:
    'EKANA connects temples with their devotees and gives temple administrators the tools to run without friction. Piloting with ISKCON Ghaziabad, August 2026.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'https://ekana.in'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${inter.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
