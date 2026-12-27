import type { ToolId } from '@/constants/tools'
import type { QAItem, TabId } from './qa'

export type SortBy = 'recommended' | 'default'

export interface QAStore {
  activeTab: TabId
  searchQuery: string
  searchResults: QAItem[]
  favorites: string[]
  userQuestions: QAItem[]
  selectedItem: QAItem | null
  recentSearches: string[]
  category: string | null
  tool: ToolId | null
  sortBy: SortBy
  /** 화면을 옮길 때마다 새 객체가 되어 스크롤 위치를 적용한다 */
  scroll: { y: number }
  startNavigation: () => () => void
  setActiveTab: (tab: TabId) => void
  openCategory: (category: string) => void
  closeCategory: () => void
  openTool: (tool: ToolId) => void
  closeTool: () => void
  setSortBy: (sortBy: SortBy) => void
  /** 입력 중인 검색어. 글자마다 기록을 쌓지 않는다 */
  typeSearch: (query: string) => void
  /** 최근 검색어, 태그처럼 한 번에 여는 검색 */
  search: (query: string) => void
  saveRecentSearch: (query: string) => void
  clearRecentSearches: () => void
  toggleFavorite: (id: string) => void
  addUserQuestion: (item: Omit<QAItem, 'id' | 'likes' | 'isUserAdded' | 'createdAt'>) => void
  deleteUserQuestion: (id: string) => void
  setSelectedItem: (item: QAItem | null) => void
  /** 이 기기에서 "도움됐어요" 를 켠 질문. 예전 저장 데이터처럼 1 이상이면 켜진 것이다 */
  likesMap: Record<string, number>
  toggleHelpful: (id: string) => void
  importData: (userQuestions: QAItem[], favorites: string[], likesMap: Record<string, number>) => void
}
