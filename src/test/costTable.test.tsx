import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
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

  it.each([
    ['dob-001', 'wallpaper-paper'],
    ['dob-001', 'wallpaper-silk'],
    ['flo-001', 'floor-engineered'],
    ['flo-001', 'floor-laminate'],
    ['flo-001', 'floor-vinyl'],
    ['flo-002', 'floor-tile'],
    ['bat-001', 'bathroom-full'],
    ['win-001', 'window-replacement'],
    ['kit-001', 'sink-replacement'],
    ['pai-002', 'interior-paint'],
    ['dem-002', 'demolition'],
  ])('%s 답변의 금액이 %s 데이터와 같다', (questionId, costId) => {
    const { min, max } = COST_ITEMS.find((item) => item.id === costId)!
    // 1.5만원은 본문에 "1만5천" 으로 적는다
    const low = `${Math.floor(min)}만${min % 1 ? `${(min % 1) * 10}천` : ''}`
    const range = `${low}–${max.toLocaleString('ko-KR')}만원`
    expect(KNOWLEDGE_BASE.find((item) => item.id === questionId)!.answer).toContain(range)
  })

  it('카테고리를 주면 그 항목만 보여준다', () => {
    render(<CostTable category="바닥재" />)
    expect(screen.getByRole('table', { name: '바닥재 비용 비교' })).toBeInTheDocument()
    expect(screen.getByRole('rowheader', { name: '강마루' })).toBeInTheDocument()
    expect(screen.queryByRole('rowheader', { name: '합지 도배' })).toBeNull()
    expect(screen.getByText('평당 8만원 – 15만원')).toBeInTheDocument()
  })
})
