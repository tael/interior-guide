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

function HomeSections() {
  const { recentSearches, clearRecentSearches, search, openCategory, setActiveTab } = useQAStore()

  return (
    <div className="mt-6 grid grid-cols-1 gap-7">
      <section>
        <SectionTitle title="공정별 핵심 가이드" />
        <ul className="-mx-4 px-4 scroll-px-4 flex gap-3 overflow-x-auto snap-x no-scrollbar md:mx-0 md:px-0 md:grid md:grid-cols-2 md:overflow-visible">
          {HOME_GUIDES.map((guide) => (
            <li key={guide.item.id} className="w-[168px] shrink-0 snap-start md:w-auto">
              <GuideCard guide={guide} />
            </li>
          ))}
        </ul>
      </section>

      {recentSearches.length > 0 && (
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
      )}

      <section>
        <SectionTitle
          title="카테고리"
          action={
            <button onClick={() => setActiveTab('browse')} className={textButton}>
              전체 보기 <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          }
        />
        <div className="grid grid-cols-5 gap-x-2 gap-y-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => openCategory(cat.id)}
              className="flex flex-col items-center gap-1.5 active:opacity-70 transition-opacity"
            >
              <span className="block w-14 h-14 rounded-full overflow-hidden bg-surface-alt">
                <Photo image={getCategoryImage(cat.id)} decorative />
              </span>
              <span className="text-[12px] font-medium leading-tight text-ink-soft whitespace-nowrap">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="추천 질문" />
        <QAList items={HOME_RECOMMENDED} lead />
      </section>
    </div>
  )
}

export function SearchPage() {
  const { searchQuery, setCalcOpen } = useQAStore()

  // 검색창은 항상 같은 자리에 두어 입력 중에 다시 만들어지지 않게 한다
  return (
    <div className="px-4 pt-2">
      {!searchQuery && <HeroCard onCalculate={() => setCalcOpen(true)} />}
      <div className={searchQuery ? undefined : 'mt-3'}>
        <SearchBox />
      </div>
      {searchQuery ? <SearchResults /> : <HomeSections />}
    </div>
  )
}
