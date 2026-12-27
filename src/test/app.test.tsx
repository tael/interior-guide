import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import App from '@/App'
import { useQAStore } from '@/stores/qaStore'

beforeEach(() => {
  localStorage.clear()
  useQAStore.setState(useQAStore.getInitialState())
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('scrollTo 가 Promise 를 돌려주는 브라우저에서도 상세가 열린다', async () => {
  vi.spyOn(window, 'scrollTo').mockImplementation((() => Promise.resolve()) as unknown as typeof window.scrollTo)
  const { container } = render(<App />)
  const card = container.querySelector('article[data-qa-id]')!
  const question = card.querySelector('h3')!.textContent!

  await act(async () => {
    fireEvent.click(card)
  })
  expect(container.querySelector('main h2')).toHaveTextContent(question)
})
