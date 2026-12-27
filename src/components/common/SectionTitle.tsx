import type { ReactNode } from 'react'

export function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between min-h-11 mb-1">
      <h2 className="type-h1 text-ink">{title}</h2>
      {action}
    </div>
  )
}
