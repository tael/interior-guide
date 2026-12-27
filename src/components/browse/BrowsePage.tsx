import clsx from 'clsx'
import { ChevronLeft, FolderOpen } from 'lucide-react'
import { CostCalc } from '@/components/browse/CostCalc'
import { CategoryIcon } from '@/components/common/CategoryIcon'
import { EmptyState } from '@/components/common/EmptyState'
import { Photo } from '@/components/common/Photo'
import { SectionTitle } from '@/components/common/SectionTitle'
import { QAList } from '@/components/qa/QAList'
import { CATEGORIES } from '@/constants/categories'
import { getCategoryImage } from '@/constants/categoryImages'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { useQAStore } from '@/stores/qaStore'
import type { Category, QAItem } from '@/types/qa'
import type { SortBy } from '@/types/store'
import { getItemsByCategory, sortByRecommended } from '@/utils/search'

function CategoryView({ category, items }: { category: Category; items: QAItem[] }) {
  const { closeCategory, sortBy, setSortBy, setActiveTab } = useQAStore()
  const sorted = sortBy === 'recommended' ? sortByRecommended(items) : items

  return (
    <div className="px-4 md:px-6">
      <button
        onClick={closeCategory}
        className="flex items-center gap-1 min-h-11 -ml-1 pr-3 text-[14px] font-medium text-ink-soft"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" /> 전체 카테고리
      </button>

      <div className="flex items-end justify-between gap-3 mt-1 mb-4">
        <div>
          <h2 className="text-[26px] font-bold leading-tight tracking-tight text-ink md:text-[34px]">{category.name}</h2>
          <p className="mt-1 text-[14px] text-ink-muted">{category.description}</p>
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortBy)}
          aria-label="정렬"
          className="shrink-0 min-h-11 px-3 rounded-xl border border-line bg-white text-[14px] text-ink-soft"
        >
          <option value="recommended">추천순</option>
          <option value="default">기본순</option>
        </select>
      </div>

      {sorted.length > 0 ? (
        <QAList items={sorted} lead />
      ) : (
        <EmptyState
          Icon={FolderOpen}
          title="아직 질문이 없어요"
          description="알고 있는 내용을 직접 남겨 보세요"
          action={{ label: '질문 추가하기', onClick: () => setActiveTab('add') }}
        />
      )}
    </div>
  )
}

function CategoryTile({ category, count, wide }: { category: Category; count: number; wide: boolean }) {
  const { openCategory } = useQAStore()
  return (
    <button
      onClick={() => openCategory(category.id)}
      className={clsx('text-left active:opacity-80 transition-opacity', wide && 'col-span-2')}
    >
      <span className={clsx('block w-full rounded-xl overflow-hidden bg-surface-alt', 'md:h-[200px]', wide ? 'h-[168px]' : 'h-[112px]')}>
        <Photo image={getCategoryImage(category.id)} decorative />
      </span>
      <span className="flex items-center gap-1.5 mt-2 text-[16px] font-bold text-ink">
        <CategoryIcon name={category.iconName} className="w-[18px] h-[18px] shrink-0 text-primary" />
        {category.name}
        <span className="text-[14px] font-medium text-ink-muted">{count}</span>
      </span>
      <span className="block mt-0.5 text-[14px] text-ink-muted truncate">{category.description}</span>
    </button>
  )
}

export function BrowsePage() {
  const { userQuestions, category: selectedCategory } = useQAStore()
  const allItems = [...KNOWLEDGE_BASE, ...userQuestions]
  const category = CATEGORIES.find((c) => c.id === selectedCategory)

  if (category) return <CategoryView category={category} items={getItemsByCategory(allItems, category.id)} />

  return (
    <div className="px-4 pt-2 grid grid-cols-1 gap-6 md:px-6 md:gap-10">
      <CostCalc />
      <section>
        <SectionTitle title="카테고리" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 md:gap-x-5 md:gap-y-7 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <CategoryTile
              key={cat.id}
              category={cat}
              count={getItemsByCategory(allItems, cat.id).length}
              wide={i === 0 || i === CATEGORIES.length - 1}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
