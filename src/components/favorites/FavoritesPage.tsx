import { useRef } from 'react'
import { Bookmark, Download, Upload } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { SectionTitle } from '@/components/common/SectionTitle'
import { QAList } from '@/components/qa/QAList'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { useQAStore } from '@/stores/qaStore'
import { exportData, parseImportData } from '@/utils/exportImport'

const DATA_BUTTON =
  'flex-1 min-h-12 flex items-center justify-center gap-1.5 rounded-xl border border-line bg-white text-[14px] font-semibold text-ink-soft active:bg-surface-alt'

export function FavoritesPage() {
  const { favorites, userQuestions, likesMap, importData, setActiveTab } = useQAStore()
  const fileInputRef = useRef<HTMLInputElement>(null)
  // 내가 추가한 질문은 위 목록에 이미 있다
  const favItems = KNOWLEDGE_BASE.filter((item) => favorites.includes(item.id))

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const data = parseImportData(ev.target?.result as string)
      if (!data) { alert('이 파일은 불러올 수 없어요'); return }
      if (confirm(`내 질문 ${data.userQuestions.length}개, 즐겨찾기 ${data.favorites.length}개를 불러올까요?`)) {
        importData(data.userQuestions, data.favorites, data.likesMap)
        alert('불러왔어요')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="px-4 pt-2 grid grid-cols-1 gap-7 md:px-6 md:gap-12">
      {userQuestions.length > 0 && (
        <section>
          <SectionTitle title={`내가 추가한 질문 ${userQuestions.length}개`} />
          <QAList items={userQuestions} compact />
        </section>
      )}
      {favItems.length > 0 && (
        <section>
          <SectionTitle title={`저장한 질문 ${favItems.length}개`} />
          <QAList items={favItems} lead />
        </section>
      )}
      {userQuestions.length === 0 && favItems.length === 0 && (
        <EmptyState
          Icon={Bookmark}
          title="저장한 질문이 없어요"
          description="다시 볼 답변은 책갈피를 눌러 모아 두세요"
          action={{ label: '추천 질문 보기', onClick: () => setActiveTab('search') }}
        />
      )}

      <section className="border-t border-line pt-4">
        <h2 className="type-h2 text-ink">내 기록 옮기기</h2>
        <p className="mt-1 mb-3 text-[14px] text-ink-muted">저장한 질문과 추가한 질문을 파일로 주고받아요</p>
        <div className="flex gap-2 md:max-w-[480px]">
          <button onClick={() => exportData(userQuestions, favorites, likesMap)} className={DATA_BUTTON}>
            <Download className="w-4 h-4" aria-hidden="true" /> 내보내기
          </button>
          <button onClick={() => fileInputRef.current?.click()} className={DATA_BUTTON}>
            <Upload className="w-4 h-4" aria-hidden="true" /> 가져오기
          </button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
        </div>
      </section>
    </div>
  )
}
