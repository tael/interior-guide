import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { SearchPage } from '@/components/home/SearchPage'
import { QADetail } from '@/components/qa/QADetail'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { useQAStore } from '@/stores/qaStore'
import { parseImportData } from '@/utils/exportImport'

describe('홈과 상세', () => {
  beforeEach(() => {
    localStorage.clear()
    useQAStore.setState(useQAStore.getInitialState())
  })
  afterEach(cleanup)

  it('홈에 같은 질문이 두 번 나오지 않는다', () => {
    const { container } = render(<SearchPage />)
    const ids = [...container.querySelectorAll('[data-qa-id]')].map((el) => el.getAttribute('data-qa-id'))
    expect(ids).toHaveLength(10)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('도움됐어요는 숫자 없이 켜고 끄며, 예전 백업의 값도 켜진 것으로 읽는다', () => {
    const item = KNOWLEDGE_BASE[0]
    const backup = parseImportData(
      JSON.stringify({ version: '1.0', userQuestions: [], favorites: [], likesMap: { [item.id]: 3 } }),
    )!
    useQAStore.getState().importData(backup.userQuestions, backup.favorites, backup.likesMap)
    useQAStore.setState({ selectedItem: item })
    render(<QADetail />)

    const button = screen.getByRole('button', { name: '도움됐어요' })
    expect(button).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(JSON.parse(localStorage.getItem('ig_likes')!)).toEqual({})
    fireEvent.click(button)
    expect(useQAStore.getState().likesMap).toEqual({ [item.id]: 1 })
  })
})
