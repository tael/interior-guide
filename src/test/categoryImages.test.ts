import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { CATEGORIES } from '@/constants/categories'
import { CATEGORY_IMAGES, HOME_HERO_IMAGE } from '@/constants/categoryImages'

describe('카테고리 이미지', () => {
  it('홈 대표 이미지와 모든 카테고리의 이미지 파일이 있다', () => {
    const images = [HOME_HERO_IMAGE, ...CATEGORIES.map((cat) => CATEGORY_IMAGES[cat.id])]
    images.forEach((image) => {
      expect(image?.alt).toBeTruthy()
      expect(existsSync(resolve(process.cwd(), 'public/images', image.file))).toBe(true)
    })
  })
})
