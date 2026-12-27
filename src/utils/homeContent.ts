import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import type { QAItem } from '@/types/qa'
import { getFeaturedItems } from '@/utils/search'

export interface Guide {
  label: string
  item: QAItem
}

/** 공정별 핵심 가이드에 거는 대표 질문 */
const GUIDE_QUESTIONS = [
  { label: '도배', id: 'dob-001' },
  { label: '욕실', id: 'bat-001' },
  { label: '샤시', id: 'win-001' },
  { label: '바닥', id: 'flo-001' },
]

const RECOMMENDED_COUNT = 6

export const HOME_GUIDES: Guide[] = GUIDE_QUESTIONS.flatMap(({ label, id }) => {
  const item = KNOWLEDGE_BASE.find((i) => i.id === id)
  return item ? [{ label, item }] : []
})

/** 가이드에 이미 나온 질문은 뺀다 */
export const HOME_RECOMMENDED: QAItem[] = getFeaturedItems(KNOWLEDGE_BASE)
  .filter((item) => !HOME_GUIDES.some((guide) => guide.item.id === item.id))
  .slice(0, RECOMMENDED_COUNT)
