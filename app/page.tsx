// app/page.tsx
import { NLConcierge } from '@/components/concierge/NLConcierge'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Top bar */}
      <header className="bg-protocol-ink px-7 py-3.5 flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/90">
          The London Protocol
        </span>
        <span className="w-1 h-1 rounded-full bg-protocol-teal" />
        <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-white/35">
          Zero-Commission Stays
        </span>
        <div className="ml-auto flex items-center gap-4">
          <a href="/loop"    className="font-mono text-[10px] tracking-[0.1em] uppercase text-white/40 hover:text-white/70 transition-colors">The Loop</a>
          <a href="/onboard" className="font-mono text-[10px] tracking-[0.1em] uppercase text-white/40 hover:text-white/70 transition-colors">List your property</a>
          <a href="/login"   className="font-mono text-[10px] tracking-[0.1em] uppercase text-white/40 hover:text-white/70 transition-colors">Sign in</a>
        </div>
      </header>

      <div className="py-12">
        <NLConcierge />
      </div>
    </main>
  )
}
