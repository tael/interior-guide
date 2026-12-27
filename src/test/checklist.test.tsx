import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import { CHECKLIST_STAGES, Checklist } from '@/features/checklist'

describe('점검 체크리스트', () => {
  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('체크 상태를 다시 열어도 유지하고 초기화하면 지운다', () => {
    expect(CHECKLIST_STAGES).toHaveLength(4)
    CHECKLIST_STAGES.forEach((stage) => {
      expect(stage.items.length).toBeGreaterThanOrEqual(5)
      expect(stage.items.length).toBeLessThanOrEqual(8)
    })

    const first = CHECKLIST_STAGES[0].items[0].text
    const { unmount } = render(<Checklist />)
    fireEvent.click(screen.getByRole('checkbox', { name: first }))
    unmount()

    render(<Checklist />)
    expect(screen.getByRole('checkbox', { name: first })).toBeChecked()
    expect(screen.getByRole('status')).toHaveTextContent('1개 확인')

    fireEvent.click(screen.getByRole('button', { name: '초기화' }))
    expect(screen.getByRole('checkbox', { name: first })).not.toBeChecked()
    expect(screen.getByRole('status')).toHaveTextContent('0개 확인')
  })
})
