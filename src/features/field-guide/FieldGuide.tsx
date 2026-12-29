import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Photo } from '@/components/common/Photo'
import { SectionTitle } from '@/components/common/SectionTitle'
import type { ToolId } from '@/constants/tools'
import { getRelatedQuestions } from '@/features/process-guide'
import { loadJSON, saveJSON } from '@/utils/storage'
import { DAY_ROUTINE, FIELD_STEPS, FIELD_TERMS, FIRST_DAY, type FieldStep } from './data'
import { CrewDiagram, DefectDiagram, FlowDiagram, LayerDiagrams, TimelineDiagram } from './diagrams'
import { getSponsor } from './sponsors'

const KEY = 'field-checks'
const loadChecks = () => {
  const saved = loadJSON<unknown>(KEY, [])
  return Array.isArray(saved) ? saved.filter((v): v is string => typeof v === 'string') : []
}

interface Props {
  onOpenQuestion: (id: string) => void
  onOpenTool: (tool: ToolId) => void
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="min-w-0">
      <h4 className="mb-1 type-h2 text-ink">{title}</h4>
      <ul className="list-disc pl-4 type-b1 text-ink-soft break-keep">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

function StepDetail({ step, index, onOpenQuestion }: { step: FieldStep; index: number; onOpenQuestion: Props['onOpenQuestion'] }) {
  const [checks, setChecks] = useState(loadChecks)
  const sponsor = getSponsor(step.id)

  const toggle = (key: string) => {
    const next = checks.includes(key) ? checks.filter((v) => v !== key) : [...checks, key]
    setChecks(next)
    saveJSON(KEY, next)
  }

  return (
    <article aria-labelledby="field-step-title" className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="grid md:grid-cols-2">
        <div className="aspect-[3/2] bg-surface-alt">
          <Photo key={step.id} image={step.photo} loading="eager" />
        </div>
        <div className="p-4 md:p-6">
          <h3 id="field-step-title" className="type-h1 text-ink">{index + 1}. {step.title}</h3>
          <p className="mt-1 type-b1 text-ink-soft">{step.summary}</p>
          <dl className="mt-4 grid grid-cols-[72px_minmax(0,1fr)] gap-y-2 type-b1">
            <dt className="text-ink-muted">투입 직종</dt><dd className="text-ink">{step.crew}</dd>
            <dt className="text-ink-muted">기간</dt><dd className="text-ink">{step.duration}</dd>
            <dt className="text-ink-muted">먼저 할 일</dt><dd className="text-ink break-keep">{step.before}</dd>
          </dl>
        </div>
      </div>

      <div className="grid gap-6 border-t border-line p-4 md:p-6">
        <div>
          <h4 className="mb-2 type-h2 text-ink">작업 순서</h4>
          <ol className="grid gap-2 md:grid-cols-5">
            {step.flow.map((item, i) => (
              <li key={item} className="flex items-center gap-3 rounded-lg bg-surface-alt p-3 type-b1 text-ink break-keep md:flex-col md:items-start">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <List title="처음에 맡는 일" items={step.helper} />
          <List title="도구와 자재" items={step.tools} />
          <List title="안전 수칙" items={step.safety} />
        </div>
        <div>
          <h4 className="mb-1 type-h2 text-ink">자주 나는 하자</h4>
          <ul className="grid gap-2 md:grid-cols-2">
            {step.defects.map(({ problem, cause }) => (
              <li key={problem} className="type-b1 text-ink-soft break-keep">
                <b className="text-ink">{problem}</b><br />{cause}
              </li>
            ))}
          </ul>
        </div>
        <fieldset className="min-w-0">
          <legend className="type-h2 text-ink">다음 공정에 넘기기 전 확인</legend>
          {step.check.map((item) => {
            const key = `${step.id}:${item}`
            return (
              <label key={key} className="flex min-h-11 cursor-pointer items-center gap-3 py-2 type-b1 text-ink">
                <input type="checkbox" checked={checks.includes(key)} onChange={() => toggle(key)} className="h-5 w-5 shrink-0 accent-primary" />
                {item}
              </label>
            )
          })}
        </fieldset>
        <ul className="border-t border-line pt-2">
          {getRelatedQuestions(step.questionIds).map(({ id, question }) => (
            <li key={id}>
              <button onClick={() => onOpenQuestion(id)} className="flex min-h-11 w-full items-center justify-between gap-2 text-left type-b1 text-primary">
                {question}<ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        {sponsor && (
          <a href={sponsor.url} target="_blank" rel="sponsored noopener noreferrer" className="block rounded-lg border border-line p-3 type-b1 text-ink-soft">
            <b className="text-ink">{sponsor.name}</b> <span className="type-c1">광고</span><br />{sponsor.description}
          </a>
        )}
      </div>
    </article>
  )
}

const LINKS: { tool: ToolId; label: string }[] = [
  { tool: 'costs', label: '공정별 비용표' },
  { tool: 'calculator', label: '비용 계산기' },
  { tool: 'checklist', label: '점검 체크리스트' },
]

export function FieldGuide({ onOpenQuestion, onOpenTool }: Props) {
  const [stepId, setStepId] = useState(FIELD_STEPS[0].id)
  const index = FIELD_STEPS.findIndex((step) => step.id === stepId)

  return (
    <div className="grid grid-cols-1 gap-8 md:gap-12">
      <header>
        <h2 className="type-page text-ink">현장 시공 가이드</h2>
        <p className="mt-1 type-b1 text-ink-soft">현장에 처음 들어가는 사람을 위해 공정 순서와 맡는 일, 확인할 곳을 정리했습니다.</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <TimelineDiagram />
        <FlowDiagram />
      </div>

      <section>
        <SectionTitle title="공정별 시공 안내" />
        <p className="mb-3 type-b1 text-ink-muted">인원과 기간은 30평대 전체 공사의 어림값이며 현장마다 다릅니다.</p>
        <div role="group" aria-label="공정 선택" className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {FIELD_STEPS.map((step, i) => (
            <button
              key={step.id}
              onClick={() => setStepId(step.id)}
              aria-pressed={step.id === stepId}
              className={`min-h-11 rounded-lg border px-2 type-b1 break-keep ${step.id === stepId ? 'border-primary bg-primary font-bold text-white' : 'border-line bg-white text-ink'}`}
            >
              {i + 1}. {step.title}
            </button>
          ))}
        </div>
        <StepDetail step={FIELD_STEPS[index]} index={index} onOpenQuestion={onOpenQuestion} />
      </section>

      <CrewDiagram />

      <section>
        <SectionTitle title="마감 안쪽의 층 구조" />
        <LayerDiagrams />
      </section>

      <DefectDiagram />

      <section>
        <SectionTitle title="현장의 하루" />
        <ol className="grid gap-3 md:grid-cols-3">
          {DAY_ROUTINE.map(({ time, title, body }) => (
            <li key={time} className="rounded-xl border border-line border-l-4 border-l-primary bg-white p-4">
              <b className="type-h2 text-primary">{time} {title}</b>
              <p className="mt-1 type-b1 text-ink-soft">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle title="첫 출근 전에" />
        <dl className="grid gap-4 md:grid-cols-2">
          {FIRST_DAY.map(({ title, body }) => (
            <div key={title}><dt className="type-h2 text-ink">{title}</dt><dd className="mt-1 type-b1 text-ink-soft break-keep">{body}</dd></div>
          ))}
        </dl>
      </section>

      <section>
        <SectionTitle title="현장 용어" />
        <dl className="grid gap-x-8 md:grid-cols-2">
          {FIELD_TERMS.map(({ term, meaning }) => (
            <div key={term} className="grid grid-cols-[104px_minmax(0,1fr)] gap-2 border-b border-line py-2 type-b1">
              <dt className="font-bold text-ink">{term}</dt><dd className="text-ink-soft break-keep">{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav aria-label="비용과 점검" className="grid gap-2 md:grid-cols-3">
        {LINKS.map(({ tool, label }) => (
          <button key={tool} onClick={() => onOpenTool(tool)} className="flex min-h-12 items-center justify-between rounded-xl border border-line bg-white px-4 type-h2 text-primary">
            {label}<ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ))}
      </nav>
    </div>
  )
}
