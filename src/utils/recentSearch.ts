import { loadJSON, saveJSON } from '@/utils/storage'

export const MAX_RECENT = 8

const STORAGE_KEY = 'recentSearches'
const CLEANED_KEY = 'recentSearchesCleaned'

const JAMO_ONLY = /^[\s\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uD7B0-\uD7FF]+$/

const INITIALS = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ']
const VOWELS = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ']
const FINALS = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ']

// 두 번 눌러 만드는 겹자모
const COMPOUND: Record<string, string> = {
  ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ',
  ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ',
  ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ',
}

/** 문자열을 두벌식 자판에서 누른 순서의 자모로 푼다 */
function toKeystrokes(text: string): string {
  return [...text]
    .flatMap((char) => {
      const code = char.charCodeAt(0) - 0xac00
      if (code < 0 || code > 11171) return [char]
      return [INITIALS[Math.floor(code / 588)], VOWELS[Math.floor((code % 588) / 28)], FINALS[code % 28]]
    })
    .map((jamo) => COMPOUND[jamo] ?? jamo)
    .join('')
}

function isSavable(query: string): boolean {
  return [...query].length >= 2 && !JAMO_ONLY.test(query)
}

function isTypingStep(query: string, completed: string): boolean {
  const typed = toKeystrokes(query)
  const full = toKeystrokes(completed)
  return typed.length < full.length && full.startsWith(typed)
}

export function addRecentSearch(list: string[], query: string): string[] {
  const trimmed = query.trim()
  if (!isSavable(trimmed)) return list
  return [trimmed, ...list.filter((r) => r !== trimmed)].slice(0, MAX_RECENT)
}

export function storeRecentSearches(list: string[]): void {
  saveJSON(STORAGE_KEY, list)
}

/**
 * 저장된 목록을 불러와 정리한다. 목록은 최신순이라 바로 앞 항목이 바로 뒤에 입력된 값이다.
 * 입력 중간 값 제거는 한 번만 한다. 이후의 "욕실", "욕실 타일" 은 사용자가 직접 저장한 값이다.
 */
export function loadRecentSearches(): string[] {
  const stored = loadJSON<unknown>(STORAGE_KEY, [])
  const raw = Array.isArray(stored)
    ? stored.filter((r): r is string => typeof r === 'string').map((r) => r.trim())
    : []
  const cleaned = loadJSON(CLEANED_KEY, false)
  const next = raw.filter(
    (query, i) =>
      isSavable(query) &&
      raw.indexOf(query) === i &&
      (cleaned || i === 0 || !isTypingStep(query, raw[i - 1])),
  )
  storeRecentSearches(next)
  saveJSON(CLEANED_KEY, true)
  return next
}
