import { useId } from 'react'
import clsx from 'clsx'
import type { QAItem } from '@/types/qa'
import { LinkCard } from './LinkCard'
import { getLinkCards } from './links'

interface Props {
  item: Pick<QAItem, 'id' | 'relatedLinks' | 'isUserAdded'>
  className?: string
}

export function RelatedLinks({ item, className }: Props) {
  const headingId = useId()
  const cards = getLinkCards(item)
  if (cards.length === 0) return null

  return (
    <section aria-labelledby={headingId} className={clsx('@container', className)}>
      <h3 id={headingId} className="mb-2 text-sm font-semibold text-ink-soft">
        관련 자료
      </h3>
      <ul className={clsx('grid gap-2', cards.length > 1 && '@2xl:grid-cols-2')}>
        {cards.map((link) => (
          <li key={link.url}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </section>
  )
}
