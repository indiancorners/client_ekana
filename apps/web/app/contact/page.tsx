import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact — EKANA',
}

export default function ContactPage() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* H1 */}
        <h1 className="font-display text-5xl md:text-7xl text-ink leading-[1.08] tracking-tight mb-16">
          Get in touch.
        </h1>

        {/* 3-card grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Request access */}
          <div className="bg-paper-raised border border-rule rounded-xl shadow-sm p-8 flex flex-col">
            <h3 className="font-display text-2xl text-ink mb-3">Request access</h3>
            <p className="text-[15px] text-ink-muted leading-relaxed mb-6 flex-1">
              For devotees and temple administrators — use the access request form on the home page.
            </p>
            <a
              href="/#access"
              className="text-[15px] text-saffron-700 hover:text-saffron-500 font-medium transition-colors"
            >
              Go to home page →
            </a>
          </div>

          {/* Press and media */}
          <div className="bg-paper-raised border border-rule rounded-xl shadow-sm p-8 flex flex-col">
            <h3 className="font-display text-2xl text-ink mb-3">Press and media</h3>
            <p className="text-[15px] text-ink-muted leading-relaxed mb-6 flex-1">
              Email us for press inquiries. A press kit is available on request.
            </p>
            <p className="text-[15px] text-ink-muted italic">press@ekana.in</p>
          </div>

          {/* Investors and partners */}
          <div className="bg-paper-raised border border-rule rounded-xl shadow-sm p-8 flex flex-col">
            <h3 className="font-display text-2xl text-ink mb-3">Investors and partners</h3>
            <p className="text-[15px] text-ink-muted leading-relaxed mb-6 flex-1">
              Context helps. Please include what you are working on and why EKANA is relevant.
            </p>
            <p className="text-[15px] text-ink-muted italic">jatin@ekana.in</p>
          </div>
        </div>

        {/* General contact row */}
        <div className="flex flex-wrap gap-6 text-[15px] text-ink-muted border-t border-rule pt-8">
          <span>hello@ekana.in</span>
          <span>WhatsApp — async, not instant.</span>
        </div>
      </div>
    </section>
  )
}
