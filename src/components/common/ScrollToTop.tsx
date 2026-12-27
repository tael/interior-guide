import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-40 right-5 w-11 h-11 bg-primary shadow-lg rounded-full flex items-center justify-center text-white z-40 active:scale-90 transition-transform"
      aria-label="맨 위로"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  )
}
