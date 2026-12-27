import { HOME, parseHash, toHash, type Route } from '@/utils/route'

/** history.state 에 저장하는 값 */
interface Entry {
  route: Route
  depth: number // 앱 안에서 뒤로 갈 수 있는 횟수
  prev: string | null // 바로 앞 기록의 해시
  search: boolean // 검색어를 이어서 입력하면 덮어쓸 기록
  scrollY: number
}

export interface NavigationHandlers {
  resolve: (route: Route) => Route
  current: () => Route
  apply: (route: Route, scrollY?: number) => void
}

export function createNavigation({ resolve, current, apply }: NavigationHandlers) {
  let lastDepth = 0

  const entry = () => window.history.state as Entry | null
  const urlOf = (route: Route) => window.location.pathname + window.location.search + toHash(route)

  const write = (mode: 'pushState' | 'replaceState', next: Entry) => {
    lastDepth = next.depth
    window.history[mode](next, '', urlOf(next.route))
  }

  const snapshot = (): Entry =>
    entry() ?? { route: current(), depth: 0, prev: null, search: false, scrollY: 0 }

  const push = (route: Route, search = false) => {
    const next = resolve(route)
    if (toHash(next) === toHash(current())) return
    const from = snapshot()
    write('replaceState', { ...from, scrollY: window.scrollY })
    write('pushState', { route: next, depth: from.depth + 1, prev: toHash(from.route), search, scrollY: 0 })
    apply(next, 0)
  }

  /** 기록을 쌓지 않고 현재 화면만 바꾼다 */
  const replace = (route: Route, scrollY?: number) => {
    const next = resolve(route)
    write('replaceState', { ...snapshot(), route: next })
    apply(next, scrollY)
  }

  /** 검색어 입력. 검색 화면에 들어갈 때 한 번만 쌓는다 */
  const type = (query: string) => {
    const now = current()
    const route = { ...HOME, query }
    const editing = now.tab === 'search' && !now.id && (entry()?.search ?? false)
    if (editing) replace(route)
    else if (query) push(route, true)
    else apply(route)
  }

  /** 상세의 뒤로 가기. 주소로 바로 들어왔으면 사이트를 벗어나지 않는다 */
  const back = (fallback: Route) => {
    if ((entry()?.depth ?? 0) > 0) window.history.back()
    else replace(fallback, 0)
  }

  /** 상위 화면으로 이동. 바로 앞 기록이 그 화면이면 뒤로 간다 */
  const up = (parent: Route) => {
    const prev = entry()?.prev?.replace('?calc=1', '')
    if (prev === toHash(parent)) window.history.back()
    else replace(parent, 0)
  }

  const onPopState = () => {
    const state = entry()
    const route = resolve(state?.route ?? parseHash(window.location.hash))
    // 검색어를 지워 앞 화면과 같아진 기록은 건너뛴다
    if (state && state.depth > 0 && toHash(route) === toHash(current())) {
      window.history.back()
      return
    }
    const next: Entry = {
      depth: lastDepth + 1,
      prev: toHash(current()),
      search: Boolean(route.query),
      scrollY: 0,
      ...state,
      route,
    }
    write('replaceState', next)
    apply(route, next.scrollY)
  }

  /** 주소를 읽어 첫 화면을 열고 popstate 를 구독한다. 해제 함수를 돌려준다 */
  const start = () => {
    window.history.scrollRestoration = 'manual'
    const state = entry()
    const route = resolve(state?.route ?? parseHash(window.location.hash))
    write('replaceState', {
      depth: 0,
      prev: null,
      search: Boolean(route.query),
      scrollY: 0,
      ...state,
      route,
    })
    apply(route)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }

  return { push, replace, type, back, up, start }
}
