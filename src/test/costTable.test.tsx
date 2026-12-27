import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { COST_ITEMS, CostTable } from '@/features/cost-table'

describe('비용 비교표', () => {
  afterEach(cleanup)

  it('모든 항목은 min 이 max 이하이고 출처 URL 이 https 다', () => {
    expect(COST_ITEMS.length).toBeGreaterThan(0)
    COST_ITEMS.forEach((item) => {
      expect(item.min).toBeLessThanOrEqual(item.max)
      expect(item.sources.length).toBeGreaterThan(0)
      item.sources.forEach((source) => expect(source.url).toMatch(/^https:\/\//))
    })
  })

  it('카테고리를 주면 그 항목만 보여준다', () => {
    render(<CostTable category="바닥재" />)
    expect(screen.getByRole('table', { name: '바닥재 비용 비교' })).toBeInTheDocument()
    expect(screen.getByRole('rowheader', { name: '강마루' })).toBeInTheDocument()
    expect(screen.queryByRole('rowheader', { name: '합지 도배' })).toBeNull()
    expect(screen.getByText('평당 8만원 – 15만원')).toBeInTheDocument()
  })
})
