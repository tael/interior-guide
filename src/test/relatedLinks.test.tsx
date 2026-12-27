import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import linksData from '@/data/links.json'
import { RelatedLinks, getLinkCards } from '@/features/links'

describe('관련 자료', () => {
  afterEach(cleanup)

  it('질문마다 자료가 있고 검색 링크는 1개 이하이며 모든 주소가 https 다', () => {
    const curatedIds = new Set(linksData.items.map((link) => link.questionId))

    KNOWLEDGE_BASE.forEach((item) => {
      const cards = getLinkCards(item)
      const searches = cards.filter((card) => /\/results\?|search\.naver/.test(card.url))

      expect(cards.length, item.id).toBeGreaterThan(0)
      expect(searches.length, item.id).toBe(curatedIds.has(item.id) ? 0 : 1)
      searches.forEach((card) => {
        expect(card.title).toMatch(/^(유튜브|네이버)에서 검색$/)
        expect(card.query).toBeTruthy()
      })
      cards.forEach((card) => {
        expect(card.url).toMatch(/^https:\/\//)
        expect(card.point, item.id).toBeTruthy()
      })
    })
  })

  it('영상 썸네일을 지연 로딩하고 불러오지 못하면 아이콘으로 바꾼다', () => {
    const { container } = render(<RelatedLinks item={{ id: 'pai-001', relatedLinks: [] }} />)
    const image = container.querySelector('img')!
    expect(image).toHaveAttribute('src', 'https://i.ytimg.com/vi/_12mLaqBLcM/mqdefault.jpg')
    expect(image).toHaveAttribute('loading', 'lazy')

    fireEvent.error(image)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByRole('link', { name: /유튜브.*새 창/ })).toHaveAttribute('target', '_blank')
  })
})
