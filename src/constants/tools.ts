import type { PhotoInfo } from '@/constants/categoryImages'

export type ToolId = 'costs' | 'calculator' | 'checklist' | 'process' | 'field'

export interface Tool {
  /** 주소 #/tools/<id> 에 쓰는 값 */
  id: ToolId
  title: string
  description: string
  image: PhotoInfo
}

export const TOOLS: Tool[] = [
  {
    id: 'field',
    title: '현장 시공 가이드',
    description: '공정별 작업, 도구, 안전 수칙',
    image: { file: 'process/carpentry.webp', alt: '각재로 짠 천장 틀에 석고보드를 반쯤 붙인 거실' },
  },
  {
    id: 'costs',
    title: '비용 비교표',
    description: '자재와 공정별 금액, 출처',
    image: { file: 'after-flooring.webp', alt: '밝은 원목 마루를 깐 빈 거실' },
  },
  {
    id: 'calculator',
    title: '비용 계산기',
    description: '면적과 항목으로 합계 내기',
    image: { file: 'planning.webp', alt: '평면도와 계산기, 자재 견본을 놓은 책상' },
  },
  {
    id: 'checklist',
    title: '점검 체크리스트',
    description: '견적, 계약, 하자 확인',
    image: { file: 'after-bathroom.webp', alt: '베이지색 큰 타일과 유리 샤워부스가 있는 욕실' },
  },
  {
    id: 'process',
    title: '공사 순서',
    description: '철거부터 입주까지 10단계',
    image: { file: 'before-wallpaper.webp', alt: '누렇게 바래고 들뜬 벽지가 있는 빈 방' },
  },
]

export const isToolId = (value: string): value is ToolId => TOOLS.some((tool) => tool.id === value)
