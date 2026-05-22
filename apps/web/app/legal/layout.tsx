import { LegalSidebar } from '@/components/LegalSidebar'

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-[1280px] px-6 py-16">
      <div className="flex flex-col md:flex-row gap-12">
        <LegalSidebar />
        <div className="flex-1 min-w-0 max-w-[680px]">
          {children}
        </div>
      </div>
    </main>
  )
}
