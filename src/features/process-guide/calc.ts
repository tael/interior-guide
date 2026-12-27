import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import type { QAItem } from '@/types/qa'
import { HOME, toHash } from '@/utils/route'

export interface RelatedQuestion {
  id: string
  question: string
  href: string
}

/** ids 순서대로 질문 상세 링크를 만든다. 없는 id 는 건너뛴다 */
export function getRelatedQuestions(ids: string[], items: QAItem[] = KNOWLEDGE_BASE): RelatedQuestion[] {
  return ids.flatMap((id) => {
    const item = items.find((v) => v.id === id)
    return item ? [{ id, question: item.question, href: toHash({ ...HOME, id }) }] : []
  })
}
