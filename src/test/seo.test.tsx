import { afterEach, expect, it, vi } from 'vitest'
import { act, cleanup, render } from '@testing-library/react'
import App from '@/App'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { useQAStore } from '@/stores/qaStore'
import html from '../../index.html?raw'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('FAQPage 의 질문과 답변은 화면의 것과 같다', () => {
  const json = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)![1]
  const faq = JSON.parse(json) as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] }
  expect(faq.mainEntity.length).toBeGreaterThan(0)
  for (const { name, acceptedAnswer } of faq.mainEntity) {
    expect(KNOWLEDGE_BASE.find((item) => item.question === name)?.answer).toBe(acceptedAnswer.text)
  }
})

it('상세를 열면 문서 제목이 질문이 되고, 닫으면 돌아온다', () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  document.title = '기본 제목'
  render(<App />)
  act(() => useQAStore.getState().setSelectedItem(KNOWLEDGE_BASE[0]))
  expect(document.title).toBe(KNOWLEDGE_BASE[0].question)
  // happy-dom 의 history.back 은 popstate 를 보내지 않아 상태를 직접 닫는다
  act(() => useQAStore.setState({ selectedItem: null }))
  expect(document.title).toBe('기본 제목')
})
