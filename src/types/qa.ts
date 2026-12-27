export interface RelatedLink {
  title: string
  url: string
  type: 'youtube' | 'blog' | 'site'
}

export interface QAItem {
  id: string
  category: string
  question: string
  answer: string
  tags: string[]
  relatedLinks: RelatedLink[]
  /** 추천 정렬에만 쓰는 값. 이용자 반응이 아니므로 화면에 보이지 않는다 */
  likes: number
  isUserAdded?: boolean
  createdAt?: string
  isFeatured?: boolean
}

export interface Category {
  id: string
  name: string
  iconName: string
  description: string
}

export type TabId = 'search' | 'browse' | 'add' | 'favorites'
