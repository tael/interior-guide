import { Fragment, useId, type ReactNode } from 'react'
import { ArrowDown, User } from 'lucide-react'
import { CREW_ROWS, FLOW_STAGES, LAYER_SECTIONS, ROOM_MARKS, TIMELINE, TIMELINE_DAYS, type LayerSection } from './diagramData'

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
    <Figure title="전체 공정 타임라인" note="30평대 전체 공사를 약 4주로 잡은 예시입니다. 겹친 막대는 같은 날 함께 할 수 있는 공정입니다.">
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

/** 무엇이 끝나야 다음을 시작하는지 */
export function FlowDiagram() {
  return (
    <Figure title="선후 관계 흐름도" note="같은 줄은 순서를 바꾸거나 함께 할 수 있고, 화살표는 앞이 끝나야 시작합니다.">
      <ol>
        {FLOW_STAGES.map((stage, i) => (
          <Fragment key={stage.reason}>
            {i > 0 && (
              <li className="flex items-center gap-2 py-2 type-b1 text-ink-soft">
                <ArrowDown className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                {stage.reason}
              </li>
            )}
            <li className="flex flex-wrap gap-2">
              {stage.steps.map((step) => (
                <span key={step} className="min-w-[88px] flex-1 rounded-lg border-2 border-primary bg-primary-soft px-3 py-2 text-center type-h2 text-primary-strong">
                  {step}
                </span>
              ))}
            </li>
          </Fragment>
        ))}
      </ol>
    </Figure>
  )
}

/** 투입 인원을 사람 모양으로 센다 */
export function CrewDiagram() {
  return (
    <Figure title="공정별 투입 인원과 대표 장비" note="진한 사람은 최소 인원, 옅은 사람은 일이 많을 때 더 들어가는 인원입니다.">
      <ul className="grid gap-x-8 md:grid-cols-2">
        {CREW_ROWS.map(({ label, min, max, trade, tool }) => (
          <li key={label} className="grid grid-cols-[76px_minmax(0,1fr)] gap-x-2 border-b border-line py-2">
            <span className="type-h2 text-ink">{label}</span>
            <span className="flex items-center" role="img" aria-label={min === max ? `${min}명` : `${min}~${max}명`}>
              {Array.from({ length: max }, (_, i) => (
                <User key={i} aria-hidden="true" className={i < min ? 'h-5 w-5 fill-primary text-primary' : 'h-5 w-5 text-ink-idle'} />
              ))}
            </span>
            <span className="col-start-2 type-b1 text-ink-soft">{trade} · {tool}</span>
          </li>
        ))}
      </ul>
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
      <div className="grid items-center gap-4 sm:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[300px_minmax(0,1fr)]">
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

/** 욕실과 방 그림 위에 하자가 자주 나는 곳을 번호로 표시한다 */
export function DefectDiagram() {
  return (
    <Figure title="하자가 자주 나는 곳" note="번호가 붙은 곳을 넘겨주기 전에 먼저 확인합니다.">
      <div className="grid items-center gap-6 md:grid-cols-2">
        <svg viewBox="0 0 340 240" className="block w-full" aria-hidden="true" fill="none" stroke="#57534E" strokeWidth="2">
          <path d="M10 40H165V200H10Z" fill="#DDE7E4" />
          <path d="M175 40H330V200H175Z" fill="#F3ECE6" />
          <path d="M10 80H165M10 120H165M10 160H165M49 40V200M88 40V200M127 40V200" stroke="#fff" />
          <path d="M10 200H165L150 226H10Z" fill="#A8BDB7" />
          <path d="M175 200H330V226H190Z" fill="#C89B6C" />
          <rect x="100" y="128" width="46" height="20" rx="6" fill="#fff" />
          <path d="M123 148V200" strokeWidth="5" />
          <circle cx="50" cy="213" r="7" fill="#57534E" />
          <rect x="250" y="62" width="62" height="62" fill="#BFDCEB" />
          <path d="M281 62V124" />
          <rect x="190" y="90" width="42" height="110" fill="#fff" />
          <circle cx="224" cy="148" r="3" fill="#57534E" />
          <path d="M175 200H330" strokeWidth="5" />
          {ROOM_MARKS.map(({ x, y }, i) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="12" fill="#9A3412" stroke="#fff" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff" stroke="none">{i + 1}</text>
            </g>
          ))}
        </svg>
        <ol className="flex flex-col gap-2">
          {ROOM_MARKS.map(({ place, look }, i) => (
            <li key={place} className="grid grid-cols-[24px_minmax(0,1fr)] gap-2 type-b1 text-ink-soft">
              <span className="font-bold text-primary">{i + 1}</span>
              <span className="break-keep"><b className="text-ink">{place}</b> {look}</span>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}
