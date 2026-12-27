import type { Category } from '@/types/qa'

export const CATEGORIES: Category[] = [
  { id: '도배', name: '도배', iconName: 'Paintbrush', description: '도배지 종류·비용·시공' },
  { id: '바닥재', name: '바닥재', iconName: 'Grid2x2', description: '마루·장판·타일 선택' },
  { id: '화장실', name: '화장실', iconName: 'ShowerHead', description: '욕실 리모델링·방수' },
  { id: '샤시창호', name: '샤시·창호', iconName: 'AppWindow', description: '창문 교체·단열' },
  { id: '주방', name: '주방', iconName: 'ChefHat', description: '싱크대·타일·후드' },
  { id: '전기조명', name: '전기·조명', iconName: 'Lightbulb', description: '조명교체·콘센트·분전반' },
  { id: '방수누수', name: '방수·누수', iconName: 'Droplets', description: '누수 원인·방수 시공' },
  { id: '도장페인트', name: '도장·페인트', iconName: 'PaintBucket', description: '벽 페인트·셀프 도장' },
  { id: '철거구조', name: '철거·구조', iconName: 'Hammer', description: '벽체 철거·구조 변경' },
  { id: '기타', name: '기타', iconName: 'House', description: '업체 선정·견적·팁' },
]
