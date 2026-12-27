import clsx from 'clsx'
import { ChevronLeft } from 'lucide-react'
import { SITE_NAME } from '@/constants/site'
import { useScrolled } from '@/hooks/useScrolled'
import { useQAStore } from '@/stores/qaStore'
import type { TabId } from '@/types/qa'

const TAB_TITLES: Record<TabId, string> = {
  search: SITE_NAME,
  browse: '둘러보기',
  favorites: '즐겨찾기',
  add: '질문 추가',
}

export function Header() {
  const { activeTab, selectedItem, setSelectedItem } = useQAStore()
  const scrolled = useScrolled(4)

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-40 transition-colors',
        scrolled ? 'bg-canvas/85 backdrop-blur-sm' : 'bg-canvas',
      )}
    >
      <div className="flex items-center h-14 px-4 mx-auto w-full max-w-[430px]">
        {selectedItem && (
          <button
            onClick={() => setSelectedItem(null)}
            className="w-11 h-11 -ml-3 flex items-center justify-center rounded-full text-ink"
            aria-label="뒤로가기"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
        )}
        <h1 className="text-[20px] font-extrabold tracking-tight text-ink">
          {selectedItem ? SITE_NAME : TAB_TITLES[activeTab]}
        </h1>
      </div>
    </header>
  )
}
