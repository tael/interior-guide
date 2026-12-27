import { ArrowUp } from 'lucide-react'
import { useScrolled } from '@/hooks/useScrolled'

export function ScrollToTop() {
  if (!useScrolled(300)) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-[84px] md:bottom-6 left-column w-11 h-11 rounded-full bg-white border border-line shadow-md flex items-center justify-center text-primary z-40 active:scale-90 transition-transform"
      aria-label="맨 위로"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  )
}
