import type { ChecklistItem } from './data'

export interface Progress {
  done: number
  total: number
  percent: number
}

export function getProgress(items: ChecklistItem[], checkedIds: string[]): Progress {
  const done = items.filter((item) => checkedIds.includes(item.id)).length
  const total = items.length
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) }
}
