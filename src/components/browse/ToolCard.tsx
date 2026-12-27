import { Photo } from '@/components/common/Photo'
import type { Tool } from '@/constants/tools'
import { useQAStore } from '@/stores/qaStore'

export function ToolCard({ tool }: { tool: Tool }) {
  const openTool = useQAStore((s) => s.openTool)
  return (
    <button
      onClick={() => openTool(tool.id)}
      className="flex flex-col w-full h-full rounded-xl overflow-hidden bg-white border border-line text-left active:bg-surface-alt transition-colors"
    >
      <span className="block shrink-0 w-full h-[104px] bg-surface-alt md:h-40">
        <Photo image={tool.image} decorative loading="eager" />
      </span>
      <span className="block p-3 md:p-4">
        <span className="block text-[16px] font-bold text-ink">{tool.title}</span>
        <span className="block mt-0.5 text-[14px] leading-snug text-ink-muted break-keep">{tool.description}</span>
      </span>
    </button>
  )
}
