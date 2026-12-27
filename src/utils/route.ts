import type { TabId } from '@/types/qa'

/** 화면 상태. GitHub Pages 라 경로 대신 해시 주소로 옮긴다 */
export interface Route {
  tab: TabId
  category: string | null
  id: string | null
  query: string
  calc: boolean
}

export const HOME: Route = { tab: 'search', category: null, id: null, query: '', calc: false }

export function toHash({ tab, category, id, query, calc }: Route): string {
  if (id) return `#/q/${encodeURIComponent(id)}`
  if (tab === 'search') return query ? `#/search?q=${encodeURIComponent(query)}` : ''
  if (tab !== 'browse') return `#/${tab}`
  if (category) return `#/browse/${encodeURIComponent(category)}`
  return calc ? '#/browse?calc=1' : '#/browse'
}

function decode(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return ''
  }
}

export function parseHash(hash: string): Route {
  // 예전 공유 주소 #share-<id>
  if (hash.startsWith('#share-')) return { ...HOME, id: decode(hash.slice('#share-'.length)) }

  const [path, search = ''] = hash.replace(/^#\/?/, '').split('?')
  const [head, rest = ''] = path.split('/')
  const params = new URLSearchParams(search)

  if (head === 'q') return { ...HOME, id: decode(rest) }
  if (head === 'search') return { ...HOME, query: params.get('q') ?? '' }
  if (head === 'browse') {
    const category = decode(rest) || null
    return { ...HOME, tab: 'browse', category, calc: !category && params.get('calc') === '1' }
  }
  if (head === 'favorites' || head === 'add') return { ...HOME, tab: head }
  return HOME
}
