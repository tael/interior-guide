import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react'
import App from '@/App'
import { useQAStore } from '@/stores/qaStore'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { CATEGORIES } from '@/constants/categories'

const item = KNOWLEDGE_BASE[0]
const realReplace = window.history.replaceState.bind(window.history)

// happy-dom 의 history.back 은 popstate 를 보내지 않아 기록 더미를 직접 흉내 낸다
let entries: { state: unknown; url: string }[] = []
let index = 0

function fakeHistory() {
  vi.spyOn(window.history, 'pushState').mockImplementation((state, _, url) => {
    entries = [...entries.slice(0, index + 1), { state, url: String(url) }]
    index += 1
    realReplace(state, '', url)
  })
  vi.spyOn(window.history, 'replaceState').mockImplementation((state, _, url) => {
    entries[index] = { state, url: String(url) }
    realReplace(state, '', url)
  })
  vi.spyOn(window.history, 'back').mockImplementation(() => back())
}

function back() {
  if (index === 0) return
  index -= 1
  realReplace(entries[index].state, '', entries[index].url)
  act(() => void window.dispatchEvent(new PopStateEvent('popstate')))
}

function open(hash: string) {
  realReplace(null, '', `/interior-guide/${hash}`)
  entries = [{ state: null, url: `/interior-guide/${hash}` }]
  index = 0
  render(<App />)
}

const heading = (name: string) => screen.queryByRole('heading', { name })
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))

describe('뒤로 가기', () => {
  beforeEach(() => {
    localStorage.clear()
    useQAStore.setState(useQAStore.getInitialState())
    fakeHistory()
  })
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('상세를 열고 뒤로 가면 홈의 스크롤 위치로 돌아온다', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(420)
    open('')
    act(() => useQAStore.getState().setSelectedItem(item))
    expect(window.location.hash).toBe(`#/q/${item.id}`)
    expect(heading(item.question)).not.toBeNull()

    back()
    expect(window.location.hash).toBe('')
    expect(heading('카테고리')).not.toBeNull()
    expect(scrollTo).toHaveBeenLastCalledWith(0, 420)
  })

  it('홈의 카테고리 버튼 → 상세 → 뒤로 → 뒤로', () => {
    open('')
    for (const { name } of CATEGORIES) screen.getByRole('button', { name })
    click(item.category)
    expect(heading(item.category)).not.toBeNull()

    fireEvent.click(screen.getByRole('heading', { name: item.question }))
    click('뒤로가기')
    expect(window.location.hash).toBe(`#/browse/${encodeURIComponent(item.category)}`)
    back()
    expect(window.location.hash).toBe('')
  })

  it('검색어는 기록을 하나만 쌓는다', () => {
    open('')
    for (const value of ['도', '도배']) {
      fireEvent.change(screen.getByRole('searchbox'), { target: { value } })
    }
    expect(entries).toHaveLength(2)
    back()
    expect(screen.getByRole<HTMLInputElement>('searchbox').value).toBe('')
  })

  it.each([`#/q/${item.id}`, `#share-${item.id}`])('%s 로 바로 열고, 뒤로가기 버튼은 목록을 연다', (hash) => {
    open(hash)
    expect(heading(item.question)).not.toBeNull()
    click('뒤로가기')
    expect(window.history.back).not.toHaveBeenCalled()
    expect(window.location.hash).toBe(`#/browse/${encodeURIComponent(item.category)}`)
  })

  it('없는 id 면 홈을 연다', () => {
    open('#share-none')
    expect(window.location.hash).toBe('')
    expect(heading('카테고리')).not.toBeNull()
  })

  it('계산기를 펼친 뒤 뒤로 가면 먼저 닫힌다', () => {
    open('#/browse')
    click(/계산기/)
    back()
    expect(window.location.hash).toBe('#/browse')
    expect(screen.queryByLabelText('면적 (평)')).toBeNull()
  })
})
