import { describe, it, expect } from 'vitest'
import { convertArea, estimateCost, toPyeong } from '@/features/cost-calculator'
import { COST_ITEMS } from '@/features/cost-table'

const pick = (id: string, count = '1') => ({ item: COST_ITEMS.find((item) => item.id === id)!, count })

describe('비용 합산', () => {
  it('평당 항목은 면적을, 나머지는 개수를 곱해 더하고 확인 날짜를 모은다', () => {
    const floor = pick('floor-engineered')
    const bathroom = pick('bathroom-full', '2')
    const estimate = estimateCost([floor, bathroom], 25)!

    expect(estimate.min).toBe(floor.item.min * 25 + bathroom.item.min * 2)
    expect(estimate.max).toBe(floor.item.max * 25 + bathroom.item.max * 2)
    expect(estimate.checkedDates).toEqual([...new Set([floor.item.checkedAt, bathroom.item.checkedAt])].sort())
    // 개수 항목만 고르면 면적이 없어도 계산한다
    expect(estimateCost([bathroom], null)).not.toBeNull()
  })

  it('면적·개수가 잘못되면 합계를 내지 않고, ㎡ 는 평으로 바꿔 받는다', () => {
    for (const value of ['', '0', '-5', '301']) expect(toPyeong(value, 'pyeong')).toBeNull()
    expect(toPyeong('991.75', 'sqm')).toBeNull()
    expect(toPyeong('33.058', 'sqm')).toBeCloseTo(10)
    expect(convertArea('300', 'pyeong', 'sqm')).toBe('991.74')
    expect(toPyeong(convertArea('1', 'pyeong', 'sqm'), 'sqm')).not.toBeNull()

    expect(estimateCost([pick('floor-engineered')], null)).toBeNull()
    expect(estimateCost([pick('bathroom-full', '0')], 25)).toBeNull()
  })
})
