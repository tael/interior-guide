import { existsSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const SITE = 'https://tael.github.io/interior-guide/'
const html = new DOMParser().parseFromString(readFileSync('index.html', 'utf8'), 'text/html')
const meta = (key: string) =>
  html.querySelector(`meta[property="${key}"], meta[name="${key}"]`)?.getAttribute('content') ?? ''

describe('공유 미리보기', () => {
  it('공유 이미지가 절대 주소이고 실제 파일을 가리킨다', () => {
    for (const key of ['og:image', 'twitter:image']) {
      expect(meta(key).startsWith(SITE)).toBe(true)
      const file = `public/${meta(key).slice(SITE.length)}`
      expect(existsSync(file)).toBe(true)
      expect(statSync(file).size).toBeLessThan(300_000)
    }
  })

  it('제목과 설명이 비어 있지 않고 설명이 모두 같다', () => {
    expect(meta('og:title')).not.toBe('')
    expect(meta('description')).not.toBe('')
    expect(meta('og:description')).toBe(meta('description'))
    expect(meta('twitter:description')).toBe(meta('description'))
  })
})
