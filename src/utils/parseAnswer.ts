export interface AnswerCost {
  /** 원문에 적힌 금액 그대로. 예: 200만–350만원 */
  value: string
  /** 금액 바로 앞에 적힌 조건. 예: 폭 1m 기준 */
  condition: string
}

export interface AnswerStep {
  marker: string
  text: string
}

export type AnswerBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'steps'; items: AnswerStep[] }

export interface ParsedAnswer {
  summary: string
  cost: AnswerCost | null
  /** 원문 순서 그대로. 모두 이으면 공백을 뺀 원문과 같다 */
  blocks: AnswerBlock[]
}

const NUMBER = String.raw`\d[\d,]*(?:\.\d+)?`
const MONEY = String.raw`(?:(?:${NUMBER}(?:천만|백만|억\s?|만\s?|천))+(?:${NUMBER})?|${NUMBER})`
const RANGE = String.raw`\s?[–~-]\s?`

/** 금액과 금액 범위. 예: 1만5천–4만원, 8만–15만원/평 */
export const AMOUNT_SOURCE =
  String.raw`(?:무료${RANGE})?${MONEY}(?:원?${RANGE}${MONEY})?\s?원(?![목형상])대?` +
  String.raw`(?:\+|\s(?:이상|내외|안팎))?(?:/(?:평|짝|개|장|m|대))?`

const FIRST_MARKER = '①'
const MARKER = /[①-⑳]/
const LABEL = /^([^.,:]{1,30}):(?=\s|$)/
const SENTENCES_PER_PARAGRAPH = 2
const SUMMARY_LENGTH = 60
const SHORT_SUMMARY = 10
const SHORT_CONDITION = 5

function isInsideParens(before: string, after: string): boolean {
  return before.lastIndexOf('(') > before.lastIndexOf(')') && after.includes(')')
}

/** 문장 단위로 나눈다. 소수점, 괄호 안, "1." 같은 번호 뒤에서는 자르지 않는다 */
export function splitSentences(text: string): string[] {
  const sentences: string[] = []
  let start = 0
  for (const match of text.matchAll(/[.!?](?=\s)|\n+/g)) {
    const end = match.index + match[0].length
    const head = text.slice(start, end)
    if (!match[0].startsWith('\n')) {
      if (isInsideParens(head, text.slice(end)) || /(?:^|\s)\d+\.$/.test(head)) continue
    }
    sentences.push(head)
    start = end
  }
  sentences.push(text.slice(start))
  return sentences.map((s) => s.trim()).filter(Boolean)
}

/** "비용: ..." 처럼 앞에 붙은 이름표를 나눈다 */
export function splitLabel(text: string): { label: string; rest: string } | null {
  const match = LABEL.exec(text)
  return match && { label: match[1], rest: text.slice(match[0].length).trim() }
}

function toParagraphs(sentences: string[]): AnswerBlock[] {
  const groups: string[][] = []
  for (const sentence of sentences) {
    const last = groups.at(-1)
    if (!last || last.length >= SENTENCES_PER_PARAGRAPH || LABEL.test(sentence)) groups.push([sentence])
    else last.push(sentence)
  }
  return groups.map((group) => ({ type: 'paragraph', text: group.join(' ') }))
}

function toBlocks(answer: string): AnswerBlock[] {
  const [lead, ...chunks] = answer.split(/(?=[①-⑳])/)
  if (MARKER.test(lead)) chunks.unshift(lead)

  const blocks = MARKER.test(lead) ? [] : toParagraphs(splitSentences(lead))
  let run: AnswerStep[] = []

  // 마지막 항목은 첫 문장까지만 항목이고, 뒤는 이어지는 본문이다
  const closeRun = () => {
    const last = run.at(-1)
    if (!last) return
    const [first = '', ...rest] = splitSentences(last.text)
    last.text = first
    blocks.push({ type: 'steps', items: run }, ...toParagraphs(rest))
    run = []
  }

  for (const chunk of chunks) {
    if (chunk[0] === FIRST_MARKER) closeRun()
    run.push({ marker: chunk[0], text: chunk.slice(1).trim() })
  }
  closeRun()
  return blocks
}

/** 번호 항목의 제목. "문풍지: 창틀 틈새 부착" → "문풍지" */
function stepTitle({ text }: AnswerStep): string {
  const [first = ''] = splitSentences(text)
  return first.split(/\s[—→-]|:\s/)[0].replace(/\.$/, '').trim()
}

function summarize(blocks: AnswerBlock[]): string {
  const [first] = blocks
  if (!first) return ''
  const steps = blocks.find((block) => block.type === 'steps')

  if (first.type === 'paragraph') {
    const [sentence, next] = splitSentences(first.text)
    // "순서:" 처럼 번호 항목을 여는 말은 요약이 되지 못한다
    if (!steps || /[.!?]$/.test(sentence)) {
      // "가능합니다." 만으로는 뜻이 부족해 다음 문장까지 싣는다
      return sentence.length < SHORT_SUMMARY && next ? `${sentence} ${next}` : sentence
    }
  }

  const titles = steps?.items.map(stepTitle).filter(Boolean) ?? []
  let summary = titles[0] ?? ''
  for (const title of titles.slice(1)) {
    if (summary.length + title.length > SUMMARY_LENGTH) break
    summary += `, ${title}`
  }
  return summary
}

function lastClause(text: string): string {
  return text.split(/,\s(?![^(]*\))/).at(-1) ?? ''
}

function describeCondition(sentence: string, before: string): string {
  const subject = /^(.{1,24}?)(?:[은는](?=\s)|:\s|\s[—-]\s)/.exec(sentence)?.[1] ?? ''
  const open = before.lastIndexOf('(')
  let condition: string

  if (open > before.lastIndexOf(')')) {
    const inner = lastClause(before.slice(open + 1)).trim()
    const outer = lastClause(before.slice(0, open))
    condition = !inner ? outer : subject ? `${subject} ${inner}` : `${outer}(${inner})`
  } else {
    const clause = lastClause(before).trim()
    condition = clause.length < SHORT_CONDITION && subject !== clause ? `${subject} ${clause}` : clause
  }
  return condition
    .replace(/^[\s),.·]+|^비용:\s/, '')
    .trim()
    .replace(/(?:\s(?:약|총)|[은는:])$/, '')
    .trim()
}

/** 총액이나 전체 공사 금액이 있으면 그것을, 없으면 처음 나온 금액을 고른다 */
function findCost(blocks: AnswerBlock[]): AnswerCost | null {
  const texts = blocks.flatMap((b) => (b.type === 'steps' ? b.items.map((i) => i.text) : [b.text]))
  let first: AnswerCost | null = null

  for (const sentence of texts.flatMap(splitSentences)) {
    let previousEnd = 0
    for (const match of sentence.matchAll(new RegExp(AMOUNT_SOURCE, 'g'))) {
      const before = sentence.slice(previousEnd, match.index)
      previousEnd = match.index + match[0].length
      const isTotal = /(?:^|\s)(?:총|전체)\s/.test(before)
      if (first && !isTotal) continue
      const cost = { value: match[0], condition: describeCondition(sentence, before) }
      if (isTotal) return cost
      first = cost
    }
  }
  return first
}

export function parseAnswer(answer: string): ParsedAnswer {
  const blocks = toBlocks(answer)
  return { summary: summarize(blocks), cost: findCost(blocks), blocks }
}

/** 카드에는 비용이 따로 크게 보이므로, 요약이 그 금액을 되풀이하면 이어지는 내용을 쓴다 */
export function cardSummary(parsed: ParsedAnswer): string {
  const { summary, cost } = parsed
  if (!cost || !summary.includes(cost.value)) return summary
  const next = summarize(blocksAfterSummary(parsed))
  return next.includes(cost.value) ? '' : next
}

/** 요약 상자에 이미 보인 첫 문장을 본문에서 뺀다 */
export function blocksAfterSummary({ summary, blocks }: ParsedAnswer): AnswerBlock[] {
  const [first, ...rest] = blocks
  if (first?.type !== 'paragraph' || !summary || !first.text.startsWith(summary)) return blocks
  const text = first.text.slice(summary.length).trim()
  return text ? [{ type: 'paragraph', text }, ...rest] : rest
}
