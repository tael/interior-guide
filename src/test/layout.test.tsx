import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { SearchPage } from '@/components/home/SearchPage'
import { BottomNav } from '@/components/layout/BottomNav'
import { Header } from '@/components/layout/Header'
import { useQAStore } from '@/stores/qaStore'

beforeEach(() => {
  localStorage.clear()
  useQAStore.setState(useQAStore.getInitialState())
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('상단과 하단 메뉴의 항목과 선택 표시가 같고, 상단에서 추가 화면을 연다', () => {
  render(
    <>
      <Header />
      <BottomNav />
    </>,
  )
  const menus = ['상단 메뉴', '하단 메뉴'].map((name) => within(screen.getByRole('navigation', { name })))
  const labels = menus.map((menu) => menu.getAllByRole('button').map((button) => button.textContent))
  expect(labels[0]).toEqual(labels[1])

  fireEvent.click(menus[0].getByRole('button', { name: '둘러보기' }))
  for (const menu of menus) {
    expect(menu.getByRole('button', { current: 'page' })).toHaveTextContent('둘러보기')
  }

  fireEvent.click(screen.getByRole('button', { name: '내 정보 추가' }))
  expect(useQAStore.getState().activeTab).toBe('add')
})

it.each([
  { matches: false, titles: ['공정별 비용', '카테고리', '욕실 전후 비교', '추천 질문'] },
  { matches: true, titles: ['카테고리', '추천 질문', '공정별 비용', '욕실 전후 비교'] },
])('홈 구역 순서 (넓은 화면 $matches)', ({ matches, titles }) => {
  vi.spyOn(window, 'matchMedia').mockReturnValue({
    matches,
    addEventListener: () => {},
    removeEventListener: () => {},
  } as unknown as MediaQueryList)
  const { container } = render(<SearchPage />)
  const headings = [...container.querySelectorAll('h2')].map((h) => h.textContent)
  expect(headings.slice(1)).toEqual(titles)
})
