import { useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { CATEGORIES } from '@/constants/categories'
import { getCategoryImage } from '@/constants/categoryImages'
import { useQAStore } from '@/stores/qaStore'
import type { QAItem } from '@/types/qa'
import { cardSummary, itemCost, parseAnswer } from '@/utils/parseAnswer'

/** 질문 카드들이 함께 쓰는 값과 동작 */
export function useQACard(item: QAItem, onOpen?: () => void) {
  const { isFavorite, toggleFavorite, setSelectedItem, searchQuery } = useQAStore(
    useShallow((s) => ({
      isFavorite: s.favorites.includes(item.id),
      toggleFavorite: s.toggleFavorite,
      setSelectedItem: s.setSelectedItem,
      searchQuery: s.searchQuery,
    })),
  )
  const { summary, cost } = useMemo(() => {
    const parsed = parseAnswer(item.answer)
    const cost = itemCost(item, parsed)
    // 비용을 숨긴 카드의 요약은 금액을 그대로 둔다
    return { summary: cost ? cardSummary(parsed) : parsed.summary, cost }
  }, [item])

  return {
    summary,
    cost,
    searchQuery,
    isFavorite,
    image: getCategoryImage(item.category),
    category: CATEGORIES.find((c) => c.id === item.category),
    toggleFavorite: () => toggleFavorite(item.id),
    open: () => {
      onOpen?.()
      setSelectedItem(item)
    },
  }
}
