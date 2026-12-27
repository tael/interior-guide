import type { ReactNode } from 'react'
import { toSearchTerms } from '@/utils/search'

export function highlight(text: string, query: string): ReactNode {
  const terms = toSearchTerms(query)
  if (terms.length === 0) return text
  // 긴 단어부터 맞춘다
  const escaped = terms
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'gi'))
  // split with capture group → odd indices are the matched segments
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="bg-primary-soft text-primary rounded-sm px-0.5 not-italic">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}
