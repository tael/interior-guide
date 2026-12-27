import { Plus } from 'lucide-react'
import { useQAStore } from '@/stores/qaStore'

/** App 의 main 이 이 버튼 높이만큼 아래 여백을 둔다 */
export function AddFab() {
  const { activeTab, setActiveTab, selectedItem } = useQAStore()
  if (activeTab === 'add' || selectedItem) return null
  return (
    <button
      onClick={() => setActiveTab('add')}
      className="fixed bottom-[84px] right-column w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
      aria-label="내 정보 추가"
    >
      <Plus className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
    </button>
  )
}
