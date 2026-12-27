import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { SearchPage } from '@/components/home/SearchPage'
import { useQAStore } from '@/stores/qaStore'
import { loadRecentSearches } from '@/utils/recentSearch'

describe('최근 검색어', () => {
  beforeEach(() => {
    localStorage.clear()
    useQAStore.setState({ searchQuery: '', searchResults: [], recentSearches: [] })
  })
  afterEach(cleanup)

  it('조합 중간 값은 쌓이지 않고 제출한 검색어만 저장한다', () => {
    render(<SearchPage />)
    const input = screen.getByRole('searchbox')
    for (const value of ['ㅇ', '요', '욕', '욕ㅅ', '욕시', '욕실']) {
      fireEvent.change(input, { target: { value } })
    }
    fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
    fireEvent.keyDown(input, { key: 'Enter', keyCode: 229 })
    expect(useQAStore.getState().recentSearches).toEqual([])

    fireEvent.keyDown(input, { key: 'Enter' })
    fireEvent.click(screen.getByRole('button', { name: '검색' }))
    expect(useQAStore.getState().recentSearches).toEqual(['욕실'])
  })

  it('저장된 잘못된 항목은 정리하고, 이후 저장한 값은 유지한다', () => {
    const stored = ['욕실', '욕시', '욕ㅅ', '욕', '요', 'ㅇ', '화장', '화자', ' 욕실 ', 'ㅋㅋ']
    localStorage.setItem('ig_recentSearches', JSON.stringify(stored))
    expect(loadRecentSearches()).toEqual(['욕실', '화장'])

    localStorage.setItem('ig_recentSearches', JSON.stringify(['욕실 타일', '욕실']))
    expect(loadRecentSearches()).toEqual(['욕실 타일', '욕실'])
  })
})
