import type { LucideIcon } from 'lucide-react'

interface Props {
  Icon: LucideIcon
  title: string
  description: string
  action?: { label: string; onClick: () => void }
}

export function EmptyState({ Icon, title, description, action }: Props) {
  return (
    <div className="py-14 text-center">
      <Icon className="w-10 h-10 mx-auto mb-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
      <h2 className="type-h1 text-ink mb-1">{title}</h2>
      <p className="text-[14px] text-ink-muted">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-5 min-h-12 px-5 rounded-xl bg-primary text-white text-[15px] font-semibold active:bg-primary-strong"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
