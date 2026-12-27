import { formatManwon } from '@/utils/money'
import type { CostItem } from './data'

const UNIT_LABELS: Record<string, string> = {
  '만원/평': '평당',
  '만원/식': '1식',
}

/** 카테고리를 주지 않으면 전체 항목을 돌려준다 */
export function getCostItems(items: CostItem[], category?: string): CostItem[] {
  return category ? items.filter((item) => item.category === category) : items
}

/** "평당 8만원 – 15만원" 형태로 적는다. 모르는 단위는 원문을 붙인다 */
export function formatCostRange({ min, max, unit }: Pick<CostItem, 'min' | 'max' | 'unit'>): string {
  const range = `${formatManwon(min)} – ${formatManwon(max)}`
  return `${UNIT_LABELS[unit] ?? unit} ${range}`
}
