import { Calculator } from 'lucide-react'
import { Photo } from '@/components/common/Photo'
import { HOME_HERO_IMAGE } from '@/constants/categoryImages'

const TOPICS = ['공정별 비용', '공사 순서', '업체 고르기']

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
          공정별 현실 비용부터
        </h2>
        <ul className="flex flex-wrap gap-x-3 mt-2 mb-3.5 text-[14px] font-medium md:mb-0 md:text-[16px]">
          {TOPICS.map((topic) => (
            <li key={topic}>#{topic}</li>
          ))}
        </ul>
        <button
          onClick={onCalculate}
          className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl bg-white text-[15px] font-bold text-primary active:bg-primary-soft md:absolute md:right-10 md:bottom-10 md:h-[52px]"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          우리 집 평수로 계산하기
        </button>
      </div>
    </section>
  )
}
