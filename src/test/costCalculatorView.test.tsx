import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { CostCalculator } from '@/features/cost-calculator'
import { formatManwon } from '@/utils/money'

describe('비용 계산기 화면', () => {
  afterEach(cleanup)

  it('1-300평을 벗어난 값과 지수 표기는 계산하지 않고 안내한다', () => {
    render(<CostCalculator />)
    fireEvent.click(screen.getByRole('button', { name: '강마루' }))
    const input = screen.getByLabelText<HTMLInputElement>('면적')

    for (const value of ['100000000000000000000000000000', '0', '301']) {
      fireEvent.change(input, { target: { value } })
      expect(screen.getByRole('alert')).toHaveTextContent('1평에서 300평')
      expect(screen.queryByText('예상 비용 합계')).toBeNull()
    }

    fireEvent.change(input, { target: { value: '' } })
    for (const value of ['-5', '1e5', '2.555']) {
      fireEvent.change(input, { target: { value } })
      expect(input.value).toBe('')
      expect(screen.getByRole('alert')).toHaveTextContent('숫자만')
    }

    fireEvent.change(input, { target: { value: '300' } })
    expect(screen.getByRole('status')).toHaveTextContent('2,400만원 – 4,500만원')
  })

  it('1억 이상은 억 단위로 적는다', () => {
    expect(formatManwon(12000)).toBe('1억 2,000만원')
    expect(formatManwon(10000)).toBe('1억원')
    expect(formatManwon(9999)).toBe('9,999만원')
  })
})
