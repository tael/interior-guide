import { useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { CATEGORIES } from '@/constants/categories'
import { getCategoryImage } from '@/constants/categoryImages'
import { useQAStore } from '@/stores/qaStore'
import type { QAItem } from '@/types/qa'
import { cardSummary, parseAnswer } from '@/utils/parseAnswer'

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
    return { summary: cardSummary(parsed), cost: parsed.cost }
  }, [item.answer])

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
