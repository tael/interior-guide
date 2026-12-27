import { useId, useState } from 'react'
import { Photo } from '@/components/common/Photo'
import { SectionTitle } from '@/components/common/SectionTitle'
import { INITIAL_POSITION, clampPosition, getBeforeClipPath } from './calc'
import type { Comparison } from './data'

export function BeforeAfter({ comparison }: { comparison: Comparison }) {
  const id = useId()
  const [position, setPosition] = useState(INITIAL_POSITION)
  const { title, before, after } = comparison

  return (
    <section aria-labelledby={`${id}-title`} className="min-w-0">
      <SectionTitle id={`${id}-title`} title={`${title} 전후 비교`} />

      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-surface-alt">
        {/* 사진 끝의 문틀이 빈 띠처럼 보이지 않게 두 장을 같은 비율로 키운다 */}
        <Photo image={after} className="scale-110" />
        <div className="absolute inset-0" style={{ clipPath: getBeforeClipPath(position) }}>
          <Photo image={before} className="scale-110" />
        </div>
        <div
          className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-1 flex items-center gap-3 type-b1 text-ink-soft">
        <span aria-hidden="true">전</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={position}
          onChange={(event) => setPosition(clampPosition(event.target.valueAsNumber))}
          aria-label={`${title} 전후 비교 슬라이더`}
          aria-valuetext={`전 ${position}%, 후 ${100 - position}%`}
          className="h-11 min-w-0 flex-1 cursor-pointer accent-primary"
        />
        <span aria-hidden="true">후</span>
      </div>
    </section>
  )
}
