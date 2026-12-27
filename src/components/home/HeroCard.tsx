import { Calculator } from 'lucide-react'
import { Photo } from '@/components/common/Photo'
import { HOME_HERO_IMAGE } from '@/constants/categoryImages'

const TOPICS = ['공정별 비용', '공사 순서', '업체 고르기']

export function HeroCard({ onCalculate }: { onCalculate: () => void }) {
  return (
    <section className="relative h-[288px] rounded-2xl overflow-hidden bg-ink">
      <Photo image={HOME_HERO_IMAGE} loading="eager" />
      <div className="absolute inset-0 photo-scrim" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h2 className="text-[26px] font-bold leading-[1.3] tracking-tight">
          견적 받기 전에,
          <br />
          공정별 현실 비용부터
        </h2>
        <ul className="flex flex-wrap gap-x-3 mt-2 mb-3.5 text-[14px] font-medium">
          {TOPICS.map((topic) => (
            <li key={topic}>#{topic}</li>
          ))}
        </ul>
        <button
          onClick={onCalculate}
          className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl bg-white text-[15px] font-bold text-primary active:bg-primary-soft"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          우리 집 평수로 계산하기
        </button>
      </div>
    </section>
  )
}
