import type { ReactNode } from 'react'

export function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between min-h-11 mb-1 md:mb-3">
      <h2 className="text-[20px] font-bold leading-[1.4] tracking-[-0.02em] text-ink md:text-[24px]">{title}</h2>
      {action}
    </div>
  )
}
