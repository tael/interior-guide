import { useId, type ReactNode } from 'react'
import { LAYER_SECTIONS, TIMELINE, TIMELINE_DAYS, type LayerSection } from './diagramData'

function Figure({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  const id = useId()
  return (
    <figure aria-labelledby={id} className="min-w-0 rounded-xl border border-line bg-white p-4 md:p-6">
      <figcaption id={id} className="type-h1 text-ink">
        {title}
      </figcaption>
      {note && <p className="mt-1 type-b1 text-ink-muted">{note}</p>}
      <div className="mt-4">{children}</div>
    </figure>
  )
}

/** 공정마다 며칠째에 들어가는지 보여주는 막대 도식 */
export function TimelineDiagram() {
  return (
    <Figure title="공사 일정" note="30평대 전체 공사 4주 예시">
      <div aria-hidden="true" className="mb-1 ml-[84px] grid grid-cols-4 type-c1 text-ink-muted md:ml-[120px]">
        {[1, 2, 3, 4].map((week) => (
          <span key={week} className="border-l border-line pl-1">{week}주</span>
        ))}
      </div>
      <ol className="flex flex-col gap-1">
        {TIMELINE.map(({ label, start, days, phase }) => (
          <li key={label} className="grid grid-cols-[84px_minmax(0,1fr)] items-center md:grid-cols-[120px_minmax(0,1fr)]">
            <span className="type-b1 text-ink">{label}</span>
            <span className="relative block h-7 rounded bg-surface-alt">
              <span
                className="absolute inset-y-0.5 rounded"
                style={{
                  left: `${((start - 1) / TIMELINE_DAYS) * 100}%`,
                  width: `${(days / TIMELINE_DAYS) * 100}%`,
                  backgroundColor: phase,
                }}
              />
              <span className="sr-only">{`${start}일째부터 ${days}일`}</span>
            </span>
          </li>
        ))}
      </ol>
    </Figure>
  )
}

function LayerFigure({ section }: { section: LayerSection }) {
  const total = section.layers.reduce((sum, layer) => sum + layer.size, 0)
  const wall = section.kind === 'wall'
  const width = 300
  const height = 200
  const scale = (wall ? width : height) / total
  const offsets = section.layers.map((_, i) => section.layers.slice(0, i).reduce((sum, layer) => sum + layer.size, 0) * scale)
  return (
    <Figure title={section.title} note={section.note}>
      <div className="grid items-center gap-4 sm:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-1">
        <svg viewBox={`0 0 ${width} ${height}`} className="mx-auto block w-full max-w-[300px]" aria-hidden="true">
          {section.layers.map((layer, i) => {
            const at = offsets[i]
            const size = layer.size * scale
            const cx = wall ? at + size / 2 : 24 + (i % 2) * 32
            const cy = wall ? 24 + (i % 2) * 32 : at + size / 2
            return (
              <g key={layer.name}>
                <rect
                  x={wall ? at : 0}
                  y={wall ? 0 : at}
                  width={wall ? size : width}
                  height={wall ? height : size}
                  fill={layer.color}
                  stroke="#57534E"
                />
                <circle cx={cx} cy={cy} r="11" fill="#fff" stroke="#292524" strokeWidth="1.5" />
                <text x={cx} y={cy + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#292524">{i + 1}</text>
              </g>
            )
          })}
        </svg>
        <ol className="flex flex-col gap-2">
          {section.layers.map((layer, i) => (
            <li key={layer.name} className="grid grid-cols-[20px_minmax(0,1fr)] gap-2 type-b1 text-ink-soft">
              <span className="font-bold text-primary">{i + 1}</span>
              <span className="break-keep"><b className="text-ink">{layer.name}</b> {layer.role}</span>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}

export function LayerDiagrams() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {LAYER_SECTIONS.map((section) => <LayerFigure key={section.title} section={section} />)}
    </div>
  )
}
