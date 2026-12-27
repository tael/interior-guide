import type { CostItem } from './data'

export type AreaUnit = 'pyeong' | 'sqm'

export const SQM_PER_PYEONG = 3.3058

/** 1평에서 300평까지를 단위별로 적은 입력 범위 */
export const AREA_RANGES: Record<AreaUnit, { min: number; max: number; label: string }> = {
  pyeong: { min: 1, max: 300, label: '평' },
  sqm: { min: 3.31, max: 991.74, label: '㎡' },
}

export function isAreaItem(item: Pick<CostItem, 'unit'>): boolean {
  return item.unit === '만원/평'
}

/** 범위를 벗어났거나 숫자가 아니면 null */
export function toPyeong(value: string, unit: AreaUnit): number | null {
  const number = Number(value)
  const { min, max } = AREA_RANGES[unit]
  if (!(number >= min && number <= max)) return null
  return unit === 'pyeong' ? number : number / SQM_PER_PYEONG
}

/** 입력해 둔 면적을 다른 단위의 값(소수 2자리)으로 바꾼다. 숫자가 아니면 그대로 둔다 */
export function convertArea(value: string, from: AreaUnit, to: AreaUnit): string {
  const number = Number(value)
  if (from === to || value === '' || Number.isNaN(number)) return value
  const converted = to === 'sqm' ? number * SQM_PER_PYEONG : number / SQM_PER_PYEONG
  return String(Math.round(converted * 100) / 100)
}

/** 1 이상의 정수가 아니면 null */
export function toCount(value: string): number | null {
  const number = Number(value)
  return Number.isInteger(number) && number >= 1 ? number : null
}

export interface Selection {
  item: CostItem
  /** 개수로 계산하는 항목의 입력값 */
  count: string
}

export interface EstimateLine {
  item: CostItem
  quantity: number
  min: number
  max: number
}

export interface Estimate {
  lines: EstimateLine[]
  min: number
  max: number
  checkedDates: string[]
}

/**
 * 고른 항목의 합계 범위(만원)를 구한다.
 * 고른 것이 없거나 필요한 면적·개수가 하나라도 잘못되면 일부만 더하지 않고 null 을 돌려준다.
 */
export function estimateCost(selections: Selection[], pyeong: number | null): Estimate | null {
  const lines: EstimateLine[] = []
  for (const { item, count } of selections) {
    const quantity = isAreaItem(item) ? pyeong : toCount(count)
    if (quantity === null) return null
    lines.push({
      item,
      quantity,
      min: Math.round(item.min * quantity),
      max: Math.round(item.max * quantity),
    })
  }
  if (lines.length === 0) return null

  return {
    lines,
    min: lines.reduce((sum, line) => sum + line.min, 0),
    max: lines.reduce((sum, line) => sum + line.max, 0),
    checkedDates: [...new Set(lines.map((line) => line.item.checkedAt))].sort(),
  }
}
