import clsx from 'clsx'
import { QACard } from '@/components/qa/QACard'
import { QALeadCard } from '@/components/qa/QALeadCard'
import type { QAItem } from '@/types/qa'

interface Props {
  items: QAItem[]
  /** 첫 항목을 큰 사진 카드로 보인다 */
  lead?: boolean
  compact?: boolean
  onOpen?: () => void
}

/** 대표 카드가 한 줄을 다 쓰는 2열에서, 마지막 카드 옆이 비면 그 카드를 한 줄로 넓힌다 */
const FILL_LAST_ROW = 'md:max-lg:[&>:last-child:nth-child(even)]:col-span-2'

export function QAList({ items, lead = false, compact, onOpen }: Props) {
  return (
    <div className={clsx('grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-3', lead && FILL_LAST_ROW)}>
      {items.map((item, i) =>
        lead && i === 0 ? (
          <QALeadCard key={item.id} item={item} />
        ) : (
          <QACard key={item.id} item={item} compact={compact} onOpen={onOpen} />
        ),
      )}
    </div>
  )
}
