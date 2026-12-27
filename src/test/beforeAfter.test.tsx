import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import { BeforeAfter, COMPARISONS, clampPosition, getBeforeClipPath, getComparison } from '@/features/before-after'

describe('전후 비교', () => {
  afterEach(cleanup)

  it('네 카테고리를 찾고 경계 위치를 범위 안으로 맞춘다', () => {
    for (const id of ['도배', '화장실', '샤시창호', '바닥재']) {
      expect(getComparison(id)?.categoryId).toBe(id)
    }
    expect(getComparison('주방')).toBeUndefined()
    expect([clampPosition(-5), clampPosition(120), clampPosition(NaN)]).toEqual([0, 100, 50])
    expect(getBeforeClipPath(30)).toBe('inset(0 70% 0 0)')
  })

  it('슬라이더를 움직이면 전 사진이 보이는 폭이 바뀐다', () => {
    render(<BeforeAfter comparison={COMPARISONS[0]} />)
    const slider = screen.getByRole('slider', { name: '도배 전후 비교 슬라이더' })
    fireEvent.change(slider, { target: { value: '80' } })
    expect(slider).toHaveAttribute('aria-valuetext', '전 80%, 후 20%')
    const before = screen.getByRole('img', { name: COMPARISONS[0].before.alt })
    expect(before.parentElement!.style.clipPath).toBe('inset(0 20% 0 0)')
  })
})
