import { COMPARISONS, type Comparison } from './data'

export const INITIAL_POSITION = 50

/** 경계 위치를 0-100 사이 정수로 맞춘다. 숫자가 아니면 가운데로 둔다 */
export function clampPosition(value: number): number {
  if (!Number.isFinite(value)) return INITIAL_POSITION
  return Math.min(100, Math.max(0, Math.round(value)))
}

/** 위에 겹친 "전" 사진을 경계 왼쪽만 남기고 자른다 */
export function getBeforeClipPath(position: number): string {
  return `inset(0 ${100 - clampPosition(position)}% 0 0)`
}

export function getComparison(categoryId: string): Comparison | undefined {
  return COMPARISONS.find((item) => item.categoryId === categoryId)
}
