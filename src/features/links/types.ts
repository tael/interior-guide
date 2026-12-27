export type LinkKind = 'youtube' | 'blog' | 'public' | 'web' | 'search'

/** `src/data/links.json` 의 항목 */
export interface CuratedLink {
  questionId: string
  type: 'youtube' | 'blog' | 'site'
  title: string
  channel: string
  url: string
  point: string
  checkedAt: string
}

export type SearchEngine = 'youtube' | 'naver'

/** 큐레이션 자료가 없는 질문에 보일 검색 안내. point 는 답변 내용에서 가져온다 */
export interface SearchGuide {
  engine: SearchEngine
  query: string
  point: string
}

export interface LinkCardData {
  kind: LinkKind
  title: string
  url: string
  /** 채널·블로그·기관명 */
  source?: string
  /** 검색 카드의 검색어 */
  query?: string
  point?: string
  thumbnailUrl?: string
}
