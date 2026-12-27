import type { PhotoInfo } from '@/constants/categoryImages'

export interface Comparison {
  categoryId: string
  title: string
  before: PhotoInfo
  after: PhotoInfo
}

export const COMPARISONS: Comparison[] = [
  {
    categoryId: '도배',
    title: '도배',
    before: { file: 'before-wallpaper.webp', alt: '누렇게 바래고 들뜬 벽지가 있는 빈 방' },
    after: { file: 'after-wallpaper.webp', alt: '아이보리색 벽지를 바른 빈 방' },
  },
  {
    categoryId: '화장실',
    title: '욕실',
    before: { file: 'before-bathroom.webp', alt: '하늘색 타일과 오래된 욕조가 있는 욕실' },
    after: { file: 'after-bathroom.webp', alt: '베이지색 큰 타일과 유리 샤워부스가 있는 욕실' },
  },
  {
    categoryId: '샤시창호',
    title: '샤시',
    before: { file: 'before-window.webp', alt: '결로가 맺힌 낡은 알루미늄 발코니 창' },
    after: { file: 'after-window.webp', alt: '흰색 이중유리 발코니 창' },
  },
  {
    categoryId: '바닥재',
    title: '바닥',
    before: { file: 'before-flooring.webp', alt: '긁히고 갈라진 노란 장판이 깔린 빈 거실' },
    after: { file: 'after-flooring.webp', alt: '밝은 원목 마루를 깐 빈 거실' },
  },
]
