import costs from '@/data/costs-2026.json'

export interface CostSource {
  title: string
  url: string
  publishedYear: number | null
}

export interface CostItem {
  id: string
  category: string
  name: string
  unit: string
  min: number
  max: number
  scope: string
  sources: CostSource[]
  checkedAt: string
}

export const COST_ITEMS: CostItem[] = costs.items
