import { useEffect, useRef } from 'react'
import { useQAStore } from '@/stores/qaStore'
import type { QAStore } from '@/types/store'

const screenKey = ({ activeTab, category, tool, selectedItem }: QAStore) =>
  [activeTab, category, tool, selectedItem?.id].join('/')

/** 화면이 바뀌면 그 화면의 제목으로 포커스를 옮긴다. 처음 열 때와 검색어 입력 중에는 옮기지 않는다 */
export function useFocusOnScreenChange() {
  const screen = useQAStore(screenKey)
  const previous = useRef<string | null>(null)

  useEffect(() => {
    const state = useQAStore.getState()
    const next = screenKey(state)
    const changed = previous.current !== null && previous.current !== next
    previous.current = next
    if (!changed) return

    // 상세, 카테고리, 도구 화면은 본문에 제목이 있고 나머지는 헤더의 제목을 쓴다
    const hasOwnTitle = state.selectedItem || (state.activeTab === 'browse' && (state.category || state.tool))
    const title = document.querySelector<HTMLElement>(hasOwnTitle ? 'main h2' : 'header h1')
    title?.setAttribute('tabindex', '-1')
    // 뒤로 가기로 되살린 스크롤 위치는 그대로 둔다
    title?.focus({ preventScroll: true })
  }, [screen])
}
