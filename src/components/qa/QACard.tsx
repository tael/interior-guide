import clsx from 'clsx'
import { CostLabel } from '@/components/common/CostLabel'
import { Photo } from '@/components/common/Photo'
import { CategoryLabel, FavoriteButton } from '@/components/qa/CardParts'
import { useQACard } from '@/hooks/useQACard'
import type { QAItem } from '@/types/qa'
import { highlight } from '@/utils/highlight'

interface Props {
  item: QAItem
  /** 요약을 뺀 짧은 카드 */
  compact?: boolean
  onOpen?: () => void
}

/** 목록 카드. 작은 사진 옆에 질문과 비용을 둔다. 768px 부터는 사진을 위에 채운다 */
export function QACard({ item, compact = false, onOpen }: Props) {
  const { summary, cost, searchQuery, isFavorite, image, category, toggleFavorite, open } = useQACard(item, onOpen)

  const summaryText = !compact && summary && (
    <p className={clsx('text-[14px] leading-relaxed text-ink-soft line-clamp-2', cost ? 'mt-3 md:mt-2 md:mx-4' : 'mt-1')}>
      {highlight(summary, searchQuery)}
    </p>
  )

  return (
    <article
      data-qa-id={item.id}
      onClick={open}
      className="relative bg-white rounded-xl border border-line p-4 cursor-pointer active:bg-surface-alt transition-colors md:p-0 md:pb-4 md:overflow-hidden"
    >
      <div className="flex gap-3 md:flex-col">
        <div className="w-[92px] h-[92px] shrink-0 rounded-lg overflow-hidden bg-surface-alt md:w-full md:h-40 md:rounded-none">
          <Photo image={image} decorative />
        </div>
        <div className="flex-1 min-w-0 md:flex-none md:px-4">
          <div className="flex items-center justify-between h-6 mb-1">
            <CategoryLabel category={category} isUserAdded={item.isUserAdded} />
            <FavoriteButton active={isFavorite} onToggle={toggleFavorite} className="-mr-3" />
          </div>
          <h3 className="type-h2 text-ink">
            {/* 누르면 article 의 onClick 으로 이어진다. 누르는 영역은 카드 전체로 넓힌다 */}
            <button type="button" className="text-left break-keep after:absolute after:inset-0">
              {highlight(item.question, searchQuery)}
            </button>
          </h3>
          {/* 비용이 없으면 사진 옆이 비지 않게 요약을 올린다 */}
          {cost ? (
            <div className="mt-1.5">
              <CostLabel cost={cost} />
            </div>
          ) : (
            summaryText
          )}
        </div>
      </div>
      {cost && summaryText}
    </article>
  )
}
