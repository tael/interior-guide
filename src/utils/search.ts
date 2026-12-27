import type { QAItem } from '@/types/qa'

/** 검색어를 띄어 쓴 단어로 나눈다 */
export function toSearchTerms(query: string): string[] {
  return [...new Set(query.toLowerCase().split(/\s+/).filter(Boolean))]
}

function scoreText(item: QAItem, text: string): number {
  let score = 0
  if (item.question.toLowerCase().includes(text)) score += 3
  if (item.answer.toLowerCase().includes(text)) score += 2
  if (item.tags.some((t) => t.toLowerCase().includes(text))) score += 2
  if (item.category.toLowerCase().includes(text)) score += 1
  return score
}

/** 단어 일부만 맞아도 찾는다. 맞은 단어 수, 맞은 자리, 추천 순으로 정렬한다 */
export function searchItems(items: QAItem[], query: string): QAItem[] {
  const terms = toSearchTerms(query)
  if (terms.length === 0) return []
  const phrase = query.trim().toLowerCase()

  return items
    .map((item) => {
      const scores = terms.map((term) => scoreText(item, term)).filter((score) => score > 0)
      const total = scores.reduce((sum, score) => sum + score, 0)
      return { item, matched: scores.length, score: total + scoreText(item, phrase) }
    })
    .filter(({ matched }) => matched > 0)
    .sort((a, b) => b.matched - a.matched || b.score - a.score || b.item.likes - a.item.likes)
    .map(({ item }) => item)
}

export function getItemsByCategory(items: QAItem[], categoryId: string): QAItem[] {
  return items.filter((item) => item.category === categoryId)
}

export function sortByRecommended(items: QAItem[]): QAItem[] {
  return [...items].sort((a, b) => b.likes - a.likes)
}

export function getFeaturedItems(items: QAItem[]): QAItem[] {
  return sortByRecommended(items.filter((item) => item.isFeatured))
}

export function getPopularItems(items: QAItem[], limit = 5): QAItem[] {
  return sortByRecommended(items).slice(0, limit)
}
