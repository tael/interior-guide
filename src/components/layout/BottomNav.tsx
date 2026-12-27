import { Search, LayoutGrid, Bookmark } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useQAStore } from '@/stores/qaStore'
import type { TabId } from '@/types/qa'
import clsx from 'clsx'

const TABS: { id: TabId; label: string; Icon: LucideIcon }[] = [
  { id: 'search', label: '검색', Icon: Search },
  { id: 'browse', label: '둘러보기', Icon: LayoutGrid },
  { id: 'favorites', label: '즐겨찾기', Icon: Bookmark },
]

export function BottomNav() {
  const { activeTab, setActiveTab, favorites } = useQAStore()
  const badges: Partial<Record<TabId, number>> = {
    favorites: favorites.length || undefined,
  }

  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-line z-50">
      <div className="flex mx-auto w-full max-w-[430px]">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={clsx(
                'relative flex-1 flex flex-col items-center justify-center h-16 gap-1 transition-colors',
                isActive ? 'text-primary font-semibold' : 'text-ink-muted',
              )}
            >
              <span className="relative">
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                {badges[id] != null && (
                  <span className="absolute -top-1.5 -right-3 min-w-[18px] h-[18px] bg-primary text-white text-[12px] font-bold rounded-full flex items-center justify-center px-1">
                    {badges[id]}
                  </span>
                )}
              </span>
              <span className="text-[12px]">{label}</span>
            </button>
          )
        })}
      </div>
      <div className="h-safe-area-inset-bottom" />
    </nav>
  )
}
