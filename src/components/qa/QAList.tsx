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

export function QAList({ items, lead = false, compact, onOpen }: Props) {
  return (
    <div className="grid grid-cols-1 gap-3">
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
