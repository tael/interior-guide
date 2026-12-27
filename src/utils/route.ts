import { isToolId, type ToolId } from '@/constants/tools'
import type { TabId } from '@/types/qa'

/** 화면 상태. GitHub Pages 라 경로 대신 해시 주소로 옮긴다 */
export interface Route {
  tab: TabId
  category: string | null
  id: string | null
  query: string
  /** 둘러보기에서 연 비용표, 계산기 같은 화면 */
  tool: ToolId | null
}

export const HOME: Route = { tab: 'search', category: null, id: null, query: '', tool: null }

export function toHash({ tab, category, id, query, tool }: Route): string {
  if (id) return `#/q/${encodeURIComponent(id)}`
  if (tab === 'search') return query ? `#/search?q=${encodeURIComponent(query)}` : ''
  if (tab !== 'browse') return `#/${tab}`
  if (category) return `#/browse/${encodeURIComponent(category)}`
  return tool ? `#/tools/${tool}` : '#/browse'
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
    // 예전 계산기 주소 #/browse?calc=1
    const tool = !category && params.get('calc') === '1' ? 'calculator' : null
    return { ...HOME, tab: 'browse', category, tool }
  }
  if (head === 'tools') return { ...HOME, tab: 'browse', tool: isToolId(rest) ? rest : null }
  if (head === 'favorites' || head === 'add') return { ...HOME, tab: head }
  return HOME
}
