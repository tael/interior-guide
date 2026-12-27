import clsx from 'clsx'
import { ChevronLeft, Plus } from 'lucide-react'
import { TopNav } from '@/components/layout/TopNav'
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
  const { activeTab, selectedItem, setSelectedItem, setActiveTab } = useQAStore()
  const scrolled = useScrolled(4)

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-40 transition-colors',
        scrolled ? 'bg-canvas/85 backdrop-blur-sm' : 'bg-canvas',
      )}
    >
      <div className="flex items-center h-14 px-4 mx-auto w-full max-w-[430px] md:h-16 md:px-6 md:max-w-6xl">
        {selectedItem && (
          <button
            onClick={() => setSelectedItem(null)}
            className="w-11 h-11 -ml-3 flex items-center justify-center rounded-full text-ink md:hidden"
            aria-label="뒤로가기"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
        )}
        {/* 넓은 화면은 사이트 이름이 늘 보이므로 화면 제목은 낭독용으로만 남긴다 */}
        <h1 className="text-[20px] font-extrabold tracking-tight text-ink md:sr-only">
          {selectedItem ? SITE_NAME : TAB_TITLES[activeTab]}
        </h1>
        <button
          onClick={() => setActiveTab('search')}
          className="hidden md:block min-h-11 mr-6 text-[22px] font-extrabold tracking-tight text-ink"
        >
          {SITE_NAME}
        </button>
        <TopNav />
        <button
          onClick={() => setActiveTab('add')}
          aria-current={activeTab === 'add' ? 'page' : undefined}
          className="hidden md:flex items-center gap-1.5 min-h-11 ml-auto px-4 rounded-xl bg-primary text-white text-[15px] font-semibold hover:bg-primary-strong active:bg-primary-strong"
        >
          <Plus className="w-[18px] h-[18px]" strokeWidth={2.5} aria-hidden="true" />
          내 정보 추가
        </button>
      </div>
    </header>
  )
}
