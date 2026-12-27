import clsx from 'clsx'
import { Bookmark } from 'lucide-react'
import { CategoryIcon } from '@/components/common/CategoryIcon'
import type { Category } from '@/types/qa'

export function CategoryLabel({ category, isUserAdded }: { category?: Category; isUserAdded?: boolean }) {
  return (
    <span className="flex items-center gap-1 min-w-0 text-[12px] font-semibold text-ink-muted">
      <CategoryIcon name={category?.iconName ?? ''} className="w-4 h-4 shrink-0 text-primary" />
      <span className="truncate">{category?.name ?? '기타'}</span>
      {isUserAdded && (
        <span className="shrink-0 ml-1 px-1.5 py-0.5 rounded bg-primary-soft text-primary">내 질문</span>
      )}
    </span>
  )
}

export function FavoriteButton({ active, onToggle, className }: { active: boolean; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
      aria-label="즐겨찾기"
      aria-pressed={active}
      className={clsx('relative z-10 w-11 h-11 flex items-center justify-center shrink-0 rounded-full', className)}
    >
      <Bookmark
        className={clsx('w-5 h-5', active ? 'fill-primary text-primary' : 'text-ink-idle')}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  )
}
