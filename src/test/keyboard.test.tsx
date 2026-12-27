import { afterEach, beforeEach, expect, it } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from '@/App'
import { useQAStore } from '@/stores/qaStore'

beforeEach(() => {
  localStorage.clear()
  window.history.replaceState(null, '', '/')
  useQAStore.setState(useQAStore.getInitialState())
})
afterEach(cleanup)

it('키보드로 카드를 열면 상세 제목으로 포커스가 옮겨 간다', () => {
  const { container } = render(<App />)
  const title = container.querySelector('article h3')!.textContent!
  const button = screen.getByRole('button', { name: title })
  act(() => button.focus())
  expect(button).toHaveFocus()

  // 브라우저는 포커스된 button 의 Enter 와 Space 를 click 으로 보낸다
  fireEvent.click(button)
  expect(screen.getByRole('heading', { level: 2, name: title })).toHaveFocus()
})
