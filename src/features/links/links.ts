import type { QAItem } from '@/types/qa'
import linksData from '@/data/links.json'
import { SEARCH_GUIDES } from './searchGuides'
import type { CuratedLink, LinkCardData, LinkKind, SearchEngine, SearchGuide } from './types'

const CURATED_LINKS = linksData.items as CuratedLink[]

const SEARCH_ENGINES: Record<SearchEngine, { title: string; baseUrl: string }> = {
  youtube: {
    title: '유튜브에서 검색',
    baseUrl: 'https://www.youtube.com/results?search_query=',
  },
  naver: {
    title: '네이버에서 검색',
    baseUrl: 'https://search.naver.com/search.naver?query=',
  },
}

function parseWebUrl(url: string): URL | null {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed : null
  } catch {
    return null
  }
}

/** 유튜브 개별 영상 주소에서 영상 ID 를 꺼낸다. 검색·채널 주소는 null */
export function getYoutubeVideoId(url: string): string | null {
  const parsed = parseWebUrl(url)
  if (!parsed) return null

  const host = parsed.hostname.replace(/^(www|m)\./, '')
  let id: string | null | undefined
  if (host === 'youtu.be') {
    id = parsed.pathname.split('/')[1]
  } else if (host === 'youtube.com') {
    id =
      parsed.pathname === '/watch'
        ? parsed.searchParams.get('v')
        : parsed.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null
}

function getThumbnailUrl(url: string): string | undefined {
  const id = getYoutubeVideoId(url)
  return id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : undefined
}

/** site 유형은 정부 도메인만 공공 자료로 본다. 제조사·언론은 웹 자료 */
function getLinkKind(type: CuratedLink['type'], url: string): LinkKind {
  if (type !== 'site') return type
  return parseWebUrl(url)?.hostname.endsWith('.go.kr') ? 'public' : 'web'
}

function toCuratedCard(link: CuratedLink): LinkCardData {
  return {
    kind: getLinkKind(link.type, link.url),
    title: link.title,
    url: link.url,
    source: link.channel,
    point: link.point,
    thumbnailUrl: getThumbnailUrl(link.url),
  }
}

function toSearchCard({ engine, query, point }: SearchGuide): LinkCardData {
  const { title, baseUrl } = SEARCH_ENGINES[engine]
  return { kind: 'search', title, url: `${baseUrl}${encodeURIComponent(query)}`, query, point }
}

/** 사용자가 직접 넣은 링크. 웹 주소가 아니면 버린다 */
function toUserCards(links: QAItem['relatedLinks']): LinkCardData[] {
  return links.flatMap((link) => {
    const parsed = parseWebUrl(link.url)
    if (!parsed) return []
    return [
      {
        kind: getLinkKind(link.type, link.url),
        title: link.title,
        url: link.url,
        source: parsed.hostname.replace(/^www\./, ''),
        thumbnailUrl: getThumbnailUrl(link.url),
      },
    ]
  })
}

/**
 * 질문의 관련 자료 카드를 만든다. 큐레이션 자료가 있으면 그것만, 없으면 검색 카드 1개.
 * 사용자가 추가한 질문은 직접 넣은 링크를 보인다.
 */
export function getLinkCards(
  item: Pick<QAItem, 'id' | 'relatedLinks' | 'isUserAdded'>,
): LinkCardData[] {
  if (item.isUserAdded) return toUserCards(item.relatedLinks)

  const curated = CURATED_LINKS.filter((link) => link.questionId === item.id)
  if (curated.length > 0) return curated.map(toCuratedCard)

  const guide = SEARCH_GUIDES[item.id]
  return guide ? [toSearchCard(guide)] : []
}
