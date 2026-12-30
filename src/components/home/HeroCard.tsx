import { Calculator } from 'lucide-react'
import { Photo } from '@/components/common/Photo'
import { HOME_HERO_IMAGE } from '@/constants/categoryImages'

/** 넓은 화면에서는 아래 116px 를 비워 SearchPage 가 검색창을 겹쳐 놓는다 */
export function HeroCard({ onCalculate }: { onCalculate: () => void }) {
  return (
    <section className="relative h-[288px] rounded-2xl overflow-hidden bg-ink md:h-[440px]">
      <Photo image={HOME_HERO_IMAGE} loading="eager" />
      <div className="absolute inset-0 photo-scrim" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white md:px-10 md:pb-[116px]">
        <h2 className="text-[26px] font-bold leading-[1.3] tracking-tight md:text-[42px]">
          견적 받기 전에,
          <br />
          공정별 비용 확인
        </h2>
        <button
          onClick={onCalculate}
          className="mt-3.5 inline-flex items-center gap-2 min-h-11 px-4 rounded-xl bg-white text-[15px] font-bold text-primary active:bg-primary-soft md:absolute md:mt-0 md:right-10 md:bottom-10 md:h-[52px]"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          우리 집 평수로 계산하기
        </button>
      </div>
    </section>
  )
}
