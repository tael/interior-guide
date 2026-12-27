import { useState } from 'react'
import { CATEGORIES } from '@/constants/categories'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { useQAStore } from '@/stores/qaStore'
import { QACard } from '@/components/qa/QACard'
import { CostCalc } from '@/components/browse/CostCalc'
import { CategoryIcon } from '@/components/common/CategoryIcon'
import { GeneratedImage } from '@/components/common/GeneratedImage'
import { CATEGORY_IMAGES } from '@/constants/categoryImages'
import { ChevronLeft } from 'lucide-react'
import { getItemsByCategory } from '@/utils/search'

export function BrowsePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'likes' | 'default'>('likes')
  const { userQuestions } = useQAStore()

  const allItems = [...KNOWLEDGE_BASE, ...userQuestions]

  if (selectedCategory) {
    const rawItems = getItemsByCategory(allItems, selectedCategory)
    const items = sortBy === 'likes'
      ? [...rawItems].sort((a, b) => b.likes - a.likes)
      : rawItems
    const cat = CATEGORIES.find((c) => c.id === selectedCategory)
    const image = CATEGORY_IMAGES[selectedCategory]

    return (
      <div className="px-4">
        <button
          onClick={() => setSelectedCategory(null)}
          className="flex items-center gap-1.5 text-sm text-ink-soft mb-4 active:opacity-70"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" /> 카테고리 목록
        </button>

        {image && <GeneratedImage image={image} className="mb-4" />}

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {cat && <CategoryIcon name={cat.iconName} className="w-6 h-6 text-primary" />}
            <div>
              <h2 className="text-base font-bold text-ink">{cat?.name}</h2>
              <p className="text-xs text-ink-muted">{cat?.description}</p>
            </div>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'likes' | 'default')}
            className="text-xs bg-white border border-line rounded-lg px-2 py-1.5 text-ink-soft outline-none focus:border-primary"
          >
            <option value="likes">인기순</option>
            <option value="default">기본순</option>
          </select>
        </div>

        {items.length > 0 ? (
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <QACard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-ink-muted text-sm">
            아직 등록된 정보가 없어요
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="px-4">
      <CostCalc />
      <div className="flex flex-col gap-2" role="list" aria-label="카테고리 목록">
        {CATEGORIES.map((cat) => {
          const count = getItemsByCategory(allItems, cat.id).length
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-line active:scale-[0.98] transition-transform text-left"
            >
              <div
                className="w-12 h-12 rounded-xl bg-primary-soft flex items-center justify-center shrink-0"
              >
                <CategoryIcon name={cat.iconName} className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-ink">{cat.name}</div>
                <div className="text-xs text-ink-muted">{cat.description}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs font-semibold px-2 py-0.5 rounded-full bg-surface-alt text-ink-soft">
                  {count}개
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
