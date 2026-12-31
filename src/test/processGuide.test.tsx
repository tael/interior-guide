import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { PROCESS_STEPS, ProcessGuide, getRelatedQuestions } from '@/features/process-guide'

describe('공사 순서 가이드', () => {
  afterEach(cleanup)

  it('단계 순서가 공사 순서 답변과 같다', () => {
    const answer = KNOWLEDGE_BASE.find((item) => item.id === 'etc-002')!.answer
    const order = [...answer.split('. 순서가')[0].matchAll(/[①-⑩]\s*([^→]+)/g)].map((m) => m[1].trim())
    expect(PROCESS_STEPS.map((step) => step.title)).toEqual(order)
  })

  it('단계마다 실제 질문 상세로 가는 링크를 보여준다', () => {
    PROCESS_STEPS.forEach((step) => {
      expect(getRelatedQuestions(step.questionIds)).toHaveLength(step.questionIds.length)
    })
    render(<ProcessGuide />)
    expect(screen.getByRole('link', { name: '화장실 방수 시공을 꼭 해야 하나요?' })).toHaveAttribute('href', '#/q/bat-002')
  })

  it('단계마다 서로 다른 공정 사진을 보여주고, 두 작업을 묶은 단계는 2장을 보여준다', () => {
    render(<ProcessGuide />)
    const files = screen.getAllByRole('img').map((img) => img.getAttribute('src'))
    expect(files).toHaveLength(PROCESS_STEPS.flatMap((step) => step.photos).length)
    expect(new Set(files).size).toBe(files.length)
    const pairs = PROCESS_STEPS.filter((step) => step.photos.length === 2).map((step) => step.id)
    expect(pairs).toEqual(['piping', 'wall'])
  })
})
