import { useRef } from 'react'
import { Search, X } from 'lucide-react'
import { SEARCH_EXAMPLES } from '@/constants/site'
import { useQAStore } from '@/stores/qaStore'

export function SearchBox() {
  const { searchQuery, typeSearch, saveRecentSearch } = useQAStore()
  const inputRef = useRef<HTMLInputElement>(null)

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
    <div className="relative">
      <button
        type="button"
        onClick={() => saveRecentSearch(searchQuery)}
        className="absolute left-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-lg"
        aria-label="검색"
      >
        <Search className="w-5 h-5 text-primary" strokeWidth={2.25} aria-hidden="true" />
      </button>
      <input
        ref={inputRef}
        type="search"
        value={searchQuery}
        onChange={handleSearch}
        onKeyDown={handleKeyDown}
        aria-label="집수리 질문 검색"
        placeholder={`예: ${SEARCH_EXAMPLES.join(', ')}`}
        className="w-full h-[52px] pl-12 pr-11 bg-white border border-line rounded-xl text-[16px] placeholder:text-[14px] placeholder:text-ink-muted focus:border-primary"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={() => {
            typeSearch('')
            inputRef.current?.focus()
          }}
          className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center"
          aria-label="검색어 지우기"
        >
          <X className="w-5 h-5 text-ink-muted" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
