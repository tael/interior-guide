import { CostLabel } from '@/components/common/CostLabel'
import { Photo } from '@/components/common/Photo'
import { useQACard } from '@/hooks/useQACard'
import type { Guide } from '@/utils/homeContent'

/** 공정 하나의 사진과 대표 비용. 누르면 대표 질문이 열린다 */
export function GuideCard({ guide: { label, item } }: { guide: Guide }) {
  const { cost, image, open } = useQACard(item)
  // relative 가 없으면 sr-only 글자가 가로 스크롤 상자 밖으로 나가 화면 폭을 늘린다
  return (
    <button
      data-qa-id={item.id}
      onClick={open}
      className="relative flex flex-col w-full h-full rounded-xl overflow-hidden bg-white border border-line text-left active:bg-surface-alt transition-colors"
    >
      <span className="relative block shrink-0 w-full h-[116px] bg-surface-alt md:h-44 lg:h-56">
        <Photo image={image} decorative loading="eager" className="md:absolute md:inset-0 lg:object-[50%_85%]" />
      </span>
      <span className="block p-3 md:p-4">
        <span className="block mb-1 text-[15px] font-bold text-ink md:text-[16px]">{label}</span>
        {cost && <CostLabel cost={cost} clamp={2} />}
        <span className="sr-only">{item.question}</span>
      </span>
    </button>
  )
}
