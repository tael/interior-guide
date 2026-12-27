import { useQAStore } from '@/stores/qaStore'
import { QACard } from '@/components/qa/QACard'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { CATEGORIES } from '@/constants/categories'
import { getFeaturedItems } from '@/utils/search'
import { useRef, useMemo } from 'react'
import { Search, X, ChevronRight } from 'lucide-react'
import { CategoryIcon } from '@/components/common/CategoryIcon'
import { GeneratedImage } from '@/components/common/GeneratedImage'
import { HOME_HERO_IMAGE } from '@/constants/categoryImages'

function getTodayTip() {
  const dayIndex = new Date().getDate() % KNOWLEDGE_BASE.length
  return KNOWLEDGE_BASE[dayIndex]
}

export function SearchPage() {
  const {
    searchQuery,
    searchResults,
    search,
    typeSearch,
    saveRecentSearch,
    openCategory,
    setActiveTab,
    setSelectedItem,
    recentSearches,
    clearRecentSearches,
    userQuestions,
  } = useQAStore()
  const inputRef = useRef<HTMLInputElement>(null)
  const featured = getFeaturedItems(KNOWLEDGE_BASE)
  const todayTip = useMemo(() => getTodayTip(), [])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value
    typeSearch(q.trim() ? q : '')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 한글 조합을 확정하는 Enter 는 제출이 아니다
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return
    saveRecentSearch(searchQuery)
  }

  return (
    <div>
      {/* 검색창 */}
      <div className="px-5 pb-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => saveRecentSearch(searchQuery)}
            className="absolute left-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-lg"
            aria-label="검색"
          >
            <Search className="w-5 h-5 text-ink-muted" strokeWidth={2.5} aria-hidden="true" />
          </button>
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onChange={handleSearch}
            onKeyDown={handleKeyDown}
            aria-label="집수리 질문 검색"
            placeholder="집수리 비용, 방법 검색해보세요"
            className="w-full pl-12 pr-4 py-3.5 bg-surface-alt rounded-xl text-[15px] outline-none focus:bg-white focus:ring-2 focus:ring-primary/40 transition-all placeholder-ink-muted"
          />
          {searchQuery && (
            <button
              onClick={() => {
                typeSearch('')
                inputRef.current?.focus()
              }}
              className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center"
              aria-label="검색어 지우기"
            >
              <X className="w-5 h-5 text-ink-muted" />
            </button>
          )}
        </div>
      </div>

      {/* 검색 결과 */}
      {searchQuery && (
        <div className="px-5">
          {searchResults.length > 0 ? (
            <>
              <p className="text-[12px] text-ink-muted mb-3">
                "{searchQuery}" 검색 결과 {searchResults.length}개
              </p>
              <div className="flex flex-col gap-3">
                {searchResults.map((item) => (
                  <QACard
                    key={item.id}
                    item={item}
                    onOpen={() => saveRecentSearch(searchQuery)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-surface-alt flex items-center justify-center mx-auto mb-4">
                <Search className="w-7 h-7 text-ink-muted" strokeWidth={2} />
              </div>
              <p className="text-[15px] text-ink font-semibold mb-1">검색 결과가 없어요</p>
              <p className="text-[13px] text-ink-muted mb-5">다른 키워드로 검색해보세요</p>
              <button
                onClick={() => setActiveTab('add')}
                className="px-5 py-2.5 bg-primary text-white text-[13px] font-semibold rounded-full"
              >
                질문 직접 추가하기
              </button>
            </div>
          )}
        </div>
      )}

      {/* 기본 화면 (검색어 없을 때) */}
      {!searchQuery && (
        <div>
          <GeneratedImage image={HOME_HERO_IMAGE} loading="eager" className="px-5 mb-6" />

          {/* 최근 검색어 */}
          {recentSearches.length > 0 && (
            <section className="px-5 mb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[16px] font-semibold text-ink">최근 검색어</h2>
                <button onClick={clearRecentSearches} className="text-[12px] text-ink-muted">
                  전체 삭제
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((q) => (
                  <button
                    key={q}
                    onClick={() => search(q)}
                    className="text-[13px] bg-surface-alt text-ink-soft px-3.5 py-2 rounded-full font-medium"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 카테고리 */}
          <section className="px-5 mb-10">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[16px] font-semibold text-ink">카테고리</h2>
              <button
                onClick={() => setActiveTab('browse')}
                className="flex items-center gap-0.5 text-[13px] text-ink-soft font-medium"
              >
                전체 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {CATEGORIES.map((cat) => {
                return (
                  <button
                    key={cat.id}
                    onClick={() => openCategory(cat.id)}
                    className="flex flex-col items-center gap-1.5 py-2 active:opacity-60 transition-opacity"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary-soft flex items-center justify-center">
                      <CategoryIcon name={cat.iconName} className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-[11px] text-ink-soft font-medium text-center leading-tight break-keep">{cat.name}</span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* 오늘의 팁 */}
          <section className="px-5 mb-10">
            <h2 className="text-[16px] font-semibold text-ink mb-3">오늘의 팁</h2>
            <button
              onClick={() => setSelectedItem(todayTip)}
              className="w-full bg-white border border-line rounded-xl p-4 text-left active:bg-canvas transition-colors"
            >
              <div className="text-[11px] font-bold text-primary uppercase tracking-wider mb-1.5">
                {todayTip.category}
              </div>
              <div className="text-[15px] font-semibold text-ink mb-1.5 leading-snug">
                {todayTip.question}
              </div>
              <p className="text-[13px] text-ink-soft line-clamp-2 leading-relaxed">
                {todayTip.answer}
              </p>
            </button>
          </section>

          {/* 자주 묻는 질문 */}
          <section className="px-5 mb-8">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-[16px] font-semibold text-ink">자주 묻는 질문</h2>
                <p className="text-[12px] text-ink-muted mt-0.5">
                  총 {KNOWLEDGE_BASE.length + userQuestions.length}개
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {featured.slice(0, 6).map((item, i) => (
                <QACard key={item.id} item={item} rank={i + 1} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
