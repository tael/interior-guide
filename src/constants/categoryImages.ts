export interface PhotoInfo {
  file: string
  alt: string
}

export const HOME_HERO_IMAGE: PhotoInfo = {
  file: 'home-hero.webp',
  alt: '도배와 바닥 공사를 막 마친 밝은 아파트 거실',
}

/** 카테고리 id → public/images 의 이미지 */
export const CATEGORY_IMAGES: Record<string, PhotoInfo> = {
  도배: { file: 'wallpaper.webp', alt: '침실 벽에 베이지색 벽지를 바르는 도배 작업' },
  바닥재: { file: 'flooring.webp', alt: '원목 무늬 마루를 깔고 있는 바닥 시공' },
  화장실: { file: 'bathroom.webp', alt: '베이지색 타일과 유리 칸막이로 꾸민 아파트 욕실' },
  샤시창호: { file: 'window.webp', alt: '아파트 발코니의 흰색 이중창 샤시' },
  주방: { file: 'kitchen.webp', alt: '흰색 수납장을 ㄱ자로 배치한 아파트 주방' },
  전기조명: { file: 'lighting.webp', alt: '매립등과 간접 조명을 켠 거실 천장' },
  방수누수: { file: 'waterproofing.webp', alt: '발코니 바닥에 방수액을 바르는 작업' },
  도장페인트: { file: 'painting.webp', alt: '실내 벽에 미색 페인트를 칠하는 작업' },
  철거구조: { file: 'demolition.webp', alt: '콘크리트 벽이 드러난 실내 철거 현장' },
  기타: { file: 'planning.webp', alt: '평면도와 자재 견본을 놓은 공사 계획 책상' },
}

export function getCategoryImage(categoryId: string): PhotoInfo {
  return CATEGORY_IMAGES[categoryId] ?? CATEGORY_IMAGES['기타']
}
