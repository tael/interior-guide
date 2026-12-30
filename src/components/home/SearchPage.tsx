import { Fragment, type ReactNode } from 'react'
import { ChevronRight, Search } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { Photo } from '@/components/common/Photo'
import { SectionTitle } from '@/components/common/SectionTitle'
import { GuideCard } from '@/components/home/GuideCard'
import { HeroCard } from '@/components/home/HeroCard'
import { SearchBox } from '@/components/home/SearchBox'
import { QAList } from '@/components/qa/QAList'
import { CATEGORIES } from '@/constants/categories'
import { getCategoryImage } from '@/constants/categoryImages'
import { BeforeAfter, getComparison } from '@/features/before-after'
import { useMediaQuery, WIDE_SCREEN } from '@/hooks/useMediaQuery'
import { useQAStore } from '@/stores/qaStore'
import { HOME_GUIDES, HOME_RECOMMENDED } from '@/utils/homeContent'

const textButton = 'flex items-center gap-0.5 min-h-11 pl-3 text-[14px] font-medium text-ink-soft'

function SearchResults() {
  const { searchQuery, searchResults, saveRecentSearch, setActiveTab } = useQAStore()

  if (searchResults.length === 0) {
    return (
      <EmptyState
        Icon={Search}
        title="맞는 질문이 없어요"
        description="공정 이름이나 자재 이름으로 다시 찾아보세요"
        action={{ label: '질문 직접 추가하기', onClick: () => setActiveTab('add') }}
      />
    )
  }
  return (
    <>
      <p className="mt-4 mb-3 text-[14px] text-ink-muted">
        "{searchQuery}" 검색 결과 {searchResults.length}개
      </p>
      <QAList items={searchResults} onOpen={() => saveRecentSearch(searchQuery)} />
    </>
  )
}

/** 홈에 하나만 보이는 전후 비교 */
const HOME_COMPARISON = getComparison('화장실')

type SectionId = 'guides' | 'recent' | 'categories' | 'recommended' | 'comparison'

const MOBILE_ORDER: SectionId[] = ['guides', 'recent', 'categories', 'comparison', 'recommended']
const WIDE_ORDER: SectionId[] = ['categories', 'recent', 'recommended', 'guides', 'comparison']

function HomeSections() {
  const { recentSearches, clearRecentSearches, search, openCategory, openTool, setActiveTab } = useQAStore()
  // 탭 이동 순서가 보이는 순서와 같도록 CSS order 대신 그리는 순서를 바꾼다
  const order = useMediaQuery(WIDE_SCREEN) ? WIDE_ORDER : MOBILE_ORDER

  const sections: Record<SectionId, ReactNode> = {
    guides: (
      <section className="md:p-6 md:rounded-2xl md:bg-surface-alt">
        <SectionTitle
          title="공정별 비용"
          action={
            <button onClick={() => openTool('costs')} className={textButton}>
              비용표 보기 <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          }
        />
        <ul className="-mx-4 px-4 scroll-px-4 flex gap-3 overflow-x-auto snap-x no-scrollbar md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible lg:grid-cols-3">
          {HOME_GUIDES.map((guide) => (
            <li
              key={guide.item.id}
              className="w-[200px] shrink-0 snap-start md:w-auto lg:first:col-span-2 lg:last:col-span-2"
            >
              <GuideCard guide={guide} />
            </li>
          ))}
        </ul>
      </section>
    ),

    recent: recentSearches.length > 0 && (
      <section>
        <SectionTitle
          title="최근 검색어"
          action={
            <button onClick={clearRecentSearches} className={textButton}>
              전체 삭제
            </button>
          }
        />
        <div className="flex flex-wrap gap-2">
          {recentSearches.map((q) => (
            <button
              key={q}
              onClick={() => search(q)}
              className="min-h-11 px-4 rounded-full bg-surface-alt text-[14px] font-medium text-ink-soft"
            >
              {q}
            </button>
          ))}
        </div>
      </section>
    ),

    categories: (
      <section>
        <SectionTitle
          title="카테고리"
          action={
            <button onClick={() => setActiveTab('browse')} className={textButton}>
              전체 보기 <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          }
        />
        <div className="grid grid-cols-5 gap-x-2 gap-y-3 md:flex md:justify-between">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => openCategory(cat.id)}
              className="flex flex-col items-center gap-1.5 active:opacity-70 transition-opacity"
            >
              <span className="block w-14 h-14 rounded-full overflow-hidden bg-surface-alt lg:w-20 lg:h-20">
                <Photo image={getCategoryImage(cat.id)} decorative />
              </span>
              <span className="text-[12px] font-medium leading-tight text-ink-soft whitespace-nowrap lg:text-[14px]">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>
    ),

    recommended: (
      <section>
        <SectionTitle title="추천 질문" />
        <QAList items={HOME_RECOMMENDED} lead />
      </section>
    ),

    comparison: HOME_COMPARISON && (
      <div className="grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-center md:gap-8 md:p-6 md:rounded-2xl md:border md:border-line md:bg-white">
        <BeforeAfter comparison={HOME_COMPARISON} />
        <div>
          <p className="text-[16px] leading-relaxed text-ink-soft break-keep">
            막대를 좌우로 움직이면 공사 전과 후의 욕실을 견줘 볼 수 있어요.
          </p>
          <button
            onClick={() => openCategory(HOME_COMPARISON.categoryId)}
            className="mt-3 inline-flex items-center gap-1 min-h-11 px-4 rounded-xl border border-line bg-white text-[15px] font-semibold text-primary active:bg-primary-soft"
          >
            욕실 비용과 질문 보기 <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    ),
  }

  return (
    <div className="mt-6 grid grid-cols-1 gap-7 md:mt-10 md:gap-12">
      {order.map((id) => (
        <Fragment key={id}>{sections[id]}</Fragment>
      ))}
    </div>
  )
}

export function SearchPage() {
  const { searchQuery, openTool } = useQAStore()

  // 검색창은 항상 같은 자리에 두어 입력 중에 다시 만들어지지 않게 한다
  return (
    <div className="px-4 pt-2 md:px-6">
      <div className="relative">
        {!searchQuery && <HeroCard onCalculate={() => openTool('calculator')} />}
        {/* 넓은 화면은 대표 사진 안, 계산하기 버튼 왼쪽에 놓는다 */}
        <div
          className={
            searchQuery
              ? 'md:max-w-[720px]'
              : 'mt-3 md:absolute md:left-10 md:bottom-10 md:mt-0 md:w-[calc(100%-290px)]'
          }
        >
          <SearchBox />
        </div>
      </div>
      {!searchQuery && (
        <button
          onClick={() => openTool('field')}
          className="mt-4 flex w-full items-center gap-4 overflow-hidden rounded-xl border border-line bg-white pr-4 text-left"
        >
          <span className="block h-24 w-28 shrink-0 md:w-40">
            <Photo image={{ file: 'process/carpentry.webp', alt: '' }} decorative />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block type-h1 text-ink">현장 시공 가이드</span>
            <span className="block type-b1 text-ink-soft break-keep">처음 현장에 나가는 분용, 공정 14단계</span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        </button>
      )}
      {searchQuery ? <SearchResults /> : <HomeSections />}
    </div>
  )
}
