import { useId, useState } from 'react'
import { Printer, RotateCcw } from 'lucide-react'
import { getProgress } from './calc'
import { CHECKLIST_STAGES } from './data'
import { clearChecked, loadChecked, saveChecked } from './storage'
import './print.css'

const ALL_ITEMS = CHECKLIST_STAGES.flatMap((stage) => stage.items)
const BUTTON =
  'flex min-h-11 items-center justify-center gap-1 rounded-xl border-2 border-line bg-white px-4 type-b1 text-ink-soft'

export function Checklist() {
  const id = useId()
  const [checkedIds, setCheckedIds] = useState(loadChecked)
  const total = getProgress(ALL_ITEMS, checkedIds)

  const toggle = (itemId: string) => {
    const next = checkedIds.includes(itemId)
      ? checkedIds.filter((v) => v !== itemId)
      : [...checkedIds, itemId]
    setCheckedIds(next)
    saveChecked(next)
  }

  const reset = () => {
    setCheckedIds([])
    clearChecked()
  }

  return (
    <section aria-labelledby={`${id}-title`} className="@container" data-checklist-print>
      <h2 id={`${id}-title`} className="type-page text-ink mb-3">
        견적·계약·하자 점검 체크리스트
      </h2>

      <div className="mb-4 rounded-xl border border-line bg-white p-4 print:hidden">
        <p role="status" className="type-b1 text-ink mb-2">
          전체 {total.total}개 중 {total.done}개 확인 ({total.percent}%)
        </p>
        <div
          role="progressbar"
          aria-label="전체 진행률"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={total.percent}
          className="h-2 overflow-hidden rounded-full bg-surface-alt"
        >
          <div className="h-full bg-primary" style={{ width: `${total.percent}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={reset} className={BUTTON}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            초기화
          </button>
          <button type="button" onClick={() => window.print()} className={BUTTON}>
            <Printer className="h-4 w-4" aria-hidden="true" />
            인쇄
          </button>
        </div>
        <p className="type-c1 text-ink-muted mt-2">체크한 내용은 이 기기에 저장돼요</p>
      </div>

      <div className="grid gap-4 @3xl:grid-cols-2 @3xl:items-start print:block">
        {CHECKLIST_STAGES.map((stage) => {
          const progress = getProgress(stage.items, checkedIds)
          return (
            <fieldset key={stage.id} className="min-w-0 rounded-xl border border-line bg-white p-4 print:mb-4">
              {/* float 로 legend 를 테두리 안쪽에 둔다 */}
              <legend className="float-left mb-2 flex w-full justify-between gap-3 type-h2 text-ink">
                <span>{stage.title}</span>
                <span className="type-c1 text-ink-muted print:hidden">
                  {progress.done}/{progress.total}
                </span>
              </legend>
              <ul className="clear-both">
                {stage.items.map((item) => (
                  <li key={item.id} className="break-inside-avoid">
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-3">
                      <input
                        type="checkbox"
                        checked={checkedIds.includes(item.id)}
                        onChange={() => toggle(item.id)}
                        className="h-5 w-5 shrink-0 accent-primary"
                      />
                      <span className="min-w-0 type-b1 break-keep text-ink">{item.text}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          )
        })}
      </div>
    </section>
  )
}
