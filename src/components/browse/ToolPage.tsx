import { ChevronLeft } from 'lucide-react'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import type { ToolId } from '@/constants/tools'
import { Checklist } from '@/features/checklist'
import { CostCalculator } from '@/features/cost-calculator'
import { CostTable } from '@/features/cost-table'
import { FieldGuide } from '@/features/field-guide'
import { ProcessGuide } from '@/features/process-guide'
import { useQAStore } from '@/stores/qaStore'

function ToolContent({ tool }: { tool: ToolId }) {
  const setSelectedItem = useQAStore((s) => s.setSelectedItem)
  const openTool = useQAStore((s) => s.openTool)
  const openQuestion = (id: string) => setSelectedItem(KNOWLEDGE_BASE.find((item) => item.id === id) ?? null)
  switch (tool) {
    case 'costs':
      return <CostTable />
    case 'calculator':
      return <CostCalculator />
    case 'checklist':
      return <Checklist />
    case 'process':
      return (
        <ProcessGuide onOpenQuestion={openQuestion} />
      )
    case 'field':
      return <FieldGuide onOpenQuestion={openQuestion} onOpenTool={openTool} />
  }
}

/** 둘러보기에서 여는 비용표, 계산기, 체크리스트, 공사 순서 화면 */
export function ToolPage({ tool }: { tool: ToolId }) {
  const closeTool = useQAStore((s) => s.closeTool)
  return (
    <div className="px-4 md:px-6">
      <button
        onClick={closeTool}
        className="flex items-center gap-1 min-h-11 -ml-1 mb-1 pr-3 text-[14px] font-medium text-ink-soft"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" /> 둘러보기 전체
      </button>
      <ToolContent tool={tool} />
    </div>
  )
}
