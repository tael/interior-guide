import { AMOUNT_SOURCE } from '@/utils/parseAnswer'

export interface TextToken {
  type: 'text' | 'value' | 'warning' | 'arrow'
  text: string
}

const PERCENT = String.raw`\d+(?:\.\d+)?(?:\s?[–~-]\s?\d+(?:\.\d+)?)?\s?%`
const PERIOD =
  String.raw`(?<!\d)\d{1,3}(?:\s?[–~-]\s?\d{1,3})?\s?` +
  String.raw`(?:시간|개월|년|분(?![전기리해쇄])|일(?![반자부])|주(?![방택차]))`

const PATTERN = new RegExp(
  `(?<value>${AMOUNT_SOURCE}|${PERCENT}|${PERIOD})|(?<warning>위험|필수|금지|주의사항|주의)|(?<arrow>→)`,
  'g',
)

/** 금액·비율·기간과 주의 문구를 찾아 나눈다. 모두 이으면 원문과 같다 */
export function tokenize(text: string): TextToken[] {
  const tokens: TextToken[] = []
  let start = 0
  for (const match of text.matchAll(PATTERN)) {
    if (match.index > start) tokens.push({ type: 'text', text: text.slice(start, match.index) })
    const type = match.groups?.value ? 'value' : match.groups?.warning ? 'warning' : 'arrow'
    tokens.push({ type, text: match[0] })
    start = match.index + match[0].length
  }
  if (start < text.length) tokens.push({ type: 'text', text: text.slice(start) })
  return tokens
}
