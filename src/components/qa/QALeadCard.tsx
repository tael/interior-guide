import { CostLabel } from '@/components/common/CostLabel'
import { Photo } from '@/components/common/Photo'
import { CategoryLabel, FavoriteButton } from '@/components/qa/CardParts'
import { useQACard } from '@/hooks/useQACard'
import type { QAItem } from '@/types/qa'

/** 대표 카드. 목록 맨 앞에 큰 사진으로 하나만 둔다 */
export function QALeadCard({ item }: { item: QAItem }) {
  const { summary, cost, isFavorite, image, category, toggleFavorite, open } = useQACard(item)

  return (
    <article
      data-qa-id={item.id}
      onClick={open}
      className="bg-white rounded-xl border border-line overflow-hidden cursor-pointer active:bg-surface-alt transition-colors"
    >
      <div className="aspect-[16/9] bg-surface-alt">
        <Photo image={image} />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between h-6 mb-1.5">
          <CategoryLabel category={category} isUserAdded={item.isUserAdded} />
          <FavoriteButton active={isFavorite} onToggle={toggleFavorite} className="-mr-3" />
        </div>
        <h3 className="type-h1 text-ink">
          <button type="button" className="text-left break-keep">
            {item.question}
          </button>
        </h3>
        {cost && (
          <div className="mt-2">
            <CostLabel cost={cost} size="lg" />
          </div>
        )}
        {summary && <p className="mt-2 text-[14px] leading-relaxed text-ink-soft line-clamp-2">{summary}</p>}
      </div>
    </article>
  )
}
