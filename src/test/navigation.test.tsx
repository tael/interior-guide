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

  it.each([
    ['costs', '비용 비교표', '자재·공정 비용 비교'],
    ['calculator', '비용 계산기', '공사 비용 계산기'],
    ['checklist', '점검 체크리스트', '견적·계약·하자 점검 체크리스트'],
    ['process', '공사 순서', '공사 순서 가이드'],
  ])('#/tools/%s 로 바로 열고, 카드로 열면 뒤로 가기로 돌아온다', (id, card, title) => {
    open(`#/tools/${id}`)
    expect(heading(title)).not.toBeNull()
    click('둘러보기 전체')
    expect(window.location.hash).toBe('#/browse')

    click(new RegExp(`^${card}`))
    expect(window.location.hash).toBe(`#/tools/${id}`)
    expect(heading(title)).not.toBeNull()
    back()
    expect(window.location.hash).toBe('#/browse')
    expect(heading(title)).toBeNull()
  })

  it('예전 계산기 주소도 계산기를 열고, 없는 도구 주소는 둘러보기를 연다', () => {
    open('#/browse?calc=1')
    expect(window.location.hash).toBe('#/tools/calculator')
    cleanup()
    open('#/tools/none')
    expect(window.location.hash).toBe('#/browse')
  })

  it('공사 순서에서 연 질문은 뒤로 가면 공사 순서로 돌아온다', () => {
    open('#/tools/process')
    fireEvent.click(screen.getByRole('link', { name: '화장실 방수 시공을 꼭 해야 하나요?' }))
    expect(window.location.hash).toBe('#/q/bat-002')
    back()
    expect(window.location.hash).toBe('#/tools/process')
    expect(heading('공사 순서 가이드')).not.toBeNull()
  })

  it('카테고리 주소에 비용 비교표와 전후 비교가, 상세 주소에 관련 자료가 있다', () => {
    open(`#/browse/${encodeURIComponent('바닥재')}`)
    expect(screen.getByRole('table', { name: '바닥재 비용 비교' })).toBeInTheDocument()
    expect(screen.getByRole('slider', { name: '바닥 전후 비교 슬라이더' })).toBeInTheDocument()
    cleanup()
    open('#/q/pai-001')
    expect(heading('관련 자료')).not.toBeNull()
  })
})
