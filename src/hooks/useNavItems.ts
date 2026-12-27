import { Bookmark, LayoutGrid, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useQAStore } from '@/stores/qaStore'
import type { TabId } from '@/types/qa'

const TABS: { id: TabId; label: string; Icon: LucideIcon }[] = [
  { id: 'search', label: '검색', Icon: Search },
  { id: 'browse', label: '둘러보기', Icon: LayoutGrid },
  { id: 'favorites', label: '즐겨찾기', Icon: Bookmark },
]

/** 하단 탭과 상단 네비게이션이 함께 쓰는 메뉴 항목과 선택 상태 */
export function useNavItems() {
  const { activeTab, setActiveTab, favorites } = useQAStore()

  return TABS.map((tab) => {
    const isActive = activeTab === tab.id
    return {
      ...tab,
      badge: tab.id === 'favorites' && favorites.length > 0 ? favorites.length : null,
      stateClass: isActive ? 'text-primary font-semibold' : 'text-ink-muted',
      strokeWidth: isActive ? 2.5 : 1.8,
      buttonProps: {
        onClick: () => setActiveTab(tab.id),
        'aria-current': isActive ? ('page' as const) : undefined,
      },
    }
  })
}
