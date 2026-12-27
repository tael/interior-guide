import { describe, it, expect } from 'vitest'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { tokenize } from '@/utils/emphasis'
import { blocksAfterSummary, cardSummary, itemCost, parseAnswer,type AnswerBlock } from '@/utils/parseAnswer'

const compact = (text: string) => text.replace(/\s/g, '')
const join = (blocks: AnswerBlock[]) =>
  compact(
    blocks
      .map((b) => (b.type === 'steps' ? b.items.map((i) => i.marker + i.text).join('') : b.text))
      .join(''),
  )
const answerOf = (id: string) => parseAnswer(KNOWLEDGE_BASE.find((i) => i.id === id)!.answer)

describe('parseAnswer', () => {
  it.each(KNOWLEDGE_BASE.map((i) => [i.id, i.answer]))('%s 의 글자와 번호 항목이 빠지지 않는다', (_, answer) => {
    const parsed = parseAnswer(answer)
    expect(join(parsed.blocks)).toBe(compact(answer))

    const steps = parsed.blocks.flatMap((b) => (b.type === 'steps' ? b.items : []))
    expect(steps).toHaveLength(answer.match(/[①-⑳]/g)?.length ?? 0)

    // 화면에서는 첫 문장이 요약 상자로 옮겨 간다
    const body = join(blocksAfterSummary(parsed))
    expect([body, compact(parsed.summary) + body]).toContain(compact(answer))

    expect(parsed.summary).not.toBe('')
    if (parsed.cost) expect(answer).toContain(parsed.cost.value)
    expect(tokenize(answer).map((t) => t.text).join('')).toBe(answer)
  })

  it('대표 비용은 총액을 먼저 뽑고, 금액이 없으면 비운다', () => {
    expect(answerOf('bat-001').cost?.value).toBe('250만–600만원')
    expect(answerOf('win-001').cost?.value).toBe('800만–1,800만원')
    expect(answerOf('flo-001').cost?.value).toBe('4만–9만원')
    expect(answerOf('dem-001').cost).toBeNull()
  })

  it('비용을 묻는 질문에는 금액과 costLabel 이 있고, costLabel 이 없으면 비용을 보이지 않는다', () => {
    for (const item of KNOWLEDGE_BASE) {
      const cost = itemCost(item, parseAnswer(item.answer))
      // 비용을 보여야 하는데 costLabel 이나 금액이 빠진 질문을 잡는다
      if (item.question.includes('비용') || item.costLabel) expect(cost?.condition, item.id).toBeTruthy()
      else expect(cost, item.id).toBeNull()
    }
  })

  it('카드 요약은 크게 보인 비용을 되풀이하지 않는다', () => {
    expect(cardSummary(answerOf('kit-001'))).toBe('부가세, 철거, 싱크볼, 후드, 수전은 별도일 수 있어요.')
    for (const { answer } of KNOWLEDGE_BASE) {
      const parsed = parseAnswer(answer)
      if (parsed.cost) expect(cardSummary(parsed)).not.toContain(parsed.cost.value)
    }
  })

  it('소수점과 괄호 안에서 문장을 자르지 않는다', () => {
    const { blocks } = parseAnswer('두께는 1.8T 입니다. 폭은 2.5m(약 1. 5평) 입니다. 비용은 1.5만원 입니다.')
    expect(blocks.map((b) => b.type === 'paragraph' && b.text)).toEqual([
      '두께는 1.8T 입니다. 폭은 2.5m(약 1. 5평) 입니다.',
      '비용은 1.5만원 입니다.',
    ])
  })

  it('금액·비율·기간과 주의 문구를 구분한다', () => {
    const marked = tokenize('2005년 이후 30–50% 추가, 24–48시간 양생 필수').filter((t) => t.type !== 'text')
    expect(marked).toEqual([
      { type: 'value', text: '30–50%' },
      { type: 'value', text: '24–48시간' },
      { type: 'warning', text: '필수' },
    ])
  })
})
