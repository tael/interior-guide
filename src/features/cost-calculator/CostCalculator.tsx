import { useId, useState } from 'react'
import clsx from 'clsx'
import { Check } from 'lucide-react'
import { formatManwon } from '@/utils/money'
import {
  AREA_RANGES,
  convertArea,
  estimateCost,
  isAreaItem,
  toCount,
  toPyeong,
  type AreaUnit,
} from './calc'
import { COST_ITEMS } from './data'

// 숫자와 소수점만, 소수는 2자리까지
const AREA_PATTERN = /^\d*(\.\d{0,2})?$/
const COUNT_PATTERN = /^\d{0,2}$/

const AREA_UNITS: AreaUnit[] = ['pyeong', 'sqm']

const INPUT = 'min-h-11 rounded-xl bg-surface-alt px-4 type-b1 text-ink'
const LEGEND = 'type-h2 text-ink mb-2'

const formatRange = (min: number, max: number) => `${formatManwon(min)} – ${formatManwon(max)}`

export function CostCalculator() {
  const id = useId()
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [counts, setCounts] = useState<Record<string, string>>({})
  const [area, setArea] = useState('')
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('pyeong')
  /** 글자를 걸러낸 입력칸. 'area' 또는 항목 id */
  const [rejected, setRejected] = useState<string | null>(null)

  const selections = COST_ITEMS.filter((item) => selectedIds.includes(item.id)).map((item) => ({
    item,
    count: counts[item.id] ?? '1',
  }))
  const countSelections = selections.filter(({ item }) => !isAreaItem(item))
  const needsArea = selections.some(({ item }) => isAreaItem(item))
  const pyeong = toPyeong(area, areaUnit)
  const estimate = estimateCost(selections, pyeong)

  const range = AREA_RANGES[areaUnit]
  const areaNotice =
    rejected === 'area'
      ? '0보다 큰 숫자만 입력할 수 있어요. 소수는 2자리까지예요'
      : area !== '' && pyeong === null
        ? `${range.min}${range.label}에서 ${range.max}${range.label} 사이로 입력해 주세요`
        : null

  const emptyMessage =
    selections.length === 0
      ? '공사 항목을 고르면 합계가 표시돼요'
      : needsArea && pyeong === null
        ? '면적을 입력하면 합계가 표시돼요'
        : '개수를 확인해 주세요'

  const toggle = (itemId: string) => {
    setRejected(null)
    setSelectedIds((ids) => (ids.includes(itemId) ? ids.filter((v) => v !== itemId) : [...ids, itemId]))
  }

  const changeArea = (value: string) => {
    const accepted = AREA_PATTERN.test(value)
    setRejected(accepted ? null : 'area')
    if (accepted) setArea(value)
  }

  const changeCount = (itemId: string, value: string) => {
    const accepted = COUNT_PATTERN.test(value)
    setRejected(accepted ? null : itemId)
    if (accepted) setCounts((prev) => ({ ...prev, [itemId]: value }))
  }

  const changeUnit = (next: AreaUnit) => {
    setRejected(null)
    setArea(convertArea(area, areaUnit, next))
    setAreaUnit(next)
  }

  return (
    <section aria-labelledby={`${id}-title`} className="@container">
      <h2 id={`${id}-title`} className="type-page text-ink mb-3">
        공사 비용 계산기
      </h2>

      <div className="grid gap-4 @3xl:grid-cols-2 @3xl:items-start">
        <div className="flex min-w-0 flex-col gap-4 rounded-xl border border-line bg-white p-4">
          <fieldset>
            <legend className={LEGEND}>공사 항목 (여러 개 선택)</legend>
            <div className="grid grid-cols-2 gap-2 @lg:grid-cols-3">
              {COST_ITEMS.map((item) => {
                const selected = selectedIds.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggle(item.id)}
                    className={clsx(
                      'flex min-h-11 items-center justify-center gap-1 rounded-xl border-2 px-2 py-2 type-b1',
                      selected ? 'border-primary bg-primary-soft text-primary' : 'border-line bg-white text-ink-soft',
                    )}
                  >
                    {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    {item.name}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor={`${id}-area`} className={clsx(LEGEND, 'block')}>
              면적
            </label>
            <div className="flex gap-2">
              <input
                id={`${id}-area`}
                type="text"
                inputMode="decimal"
                value={area}
                onChange={(e) => changeArea(e.target.value)}
                aria-invalid={areaNotice !== null}
                aria-describedby={areaNotice ? `${id}-area-notice` : undefined}
                placeholder={areaUnit === 'pyeong' ? '예: 25' : '예: 84'}
                className={clsx(INPUT, 'w-full min-w-0 flex-1')}
              />
              <div role="group" aria-label="면적 단위" className="flex gap-1">
                {AREA_UNITS.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    aria-pressed={areaUnit === unit}
                    onClick={() => changeUnit(unit)}
                    className={clsx(
                      'min-h-11 min-w-11 rounded-xl border-2 px-3 type-b1',
                      areaUnit === unit ? 'border-primary bg-primary-soft text-primary' : 'border-line text-ink-soft',
                    )}
                  >
                    {AREA_RANGES[unit].label}
                  </button>
                ))}
              </div>
            </div>
            {areaNotice && (
              <p id={`${id}-area-notice`} role="alert" className="type-c1 text-danger mt-1">
                {areaNotice}
              </p>
            )}
            <p className="type-c1 text-ink-muted mt-1">평당 단가 항목에 적용해요. 1평은 3.3058㎡예요</p>
          </div>

          {countSelections.length > 0 && (
            <fieldset className="flex flex-col gap-3">
              <legend className={LEGEND}>개수</legend>
              {countSelections.map(({ item, count }) => {
                const notice =
                  rejected === item.id
                    ? '숫자만 2자리까지 입력할 수 있어요'
                    : toCount(count) === null
                      ? '1 이상으로 입력해 주세요'
                      : null
                const inputId = `${id}-count-${item.id}`
                return (
                  <div key={item.id}>
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor={inputId} className="type-b1 text-ink">
                        {item.name} 개수
                      </label>
                      <input
                        id={inputId}
                        type="text"
                        inputMode="numeric"
                        value={count}
                        onChange={(e) => changeCount(item.id, e.target.value)}
                        aria-invalid={notice !== null}
                        aria-describedby={clsx(`${inputId}-scope`, notice && `${inputId}-notice`)}
                        className={clsx(INPUT, 'w-24 shrink-0 text-right')}
                      />
                    </div>
                    {notice && (
                      <p id={`${inputId}-notice`} role="alert" className="type-c1 text-danger mt-1 text-right">
                        {notice}
                      </p>
                    )}
                    <p id={`${inputId}-scope`} className="type-c1 text-ink-muted mt-1">
                      1개 기준: {item.scope}
                    </p>
                  </div>
                )
              })}
            </fieldset>
          )}
        </div>

        <div className="min-w-0 rounded-xl border border-line bg-white p-4 break-words">
          {estimate ? (
            <>
              <div role="status" className="rounded-xl bg-primary-soft p-4 text-center">
                <p className="type-c1 text-ink-soft mb-1">예상 비용 합계</p>
                <p className="type-h1 text-primary">{formatRange(estimate.min, estimate.max)}</p>
                <p className="type-c1 text-ink-soft mt-1">단가 확인 날짜 {estimate.checkedDates.join(', ')}</p>
              </div>
              <ul className="divide-y divide-line">
                {estimate.lines.map(({ item, quantity, min, max }) => (
                  <li key={item.id} className="pt-3 pb-1">
                    <div className="flex flex-wrap justify-between gap-x-3 type-b1 text-ink">
                      <span>
                        {item.name}{' '}
                        {isAreaItem(item) ? `${Math.round(quantity * 100) / 100}평` : `${quantity}개`}
                      </span>
                      <span className="font-semibold">{formatRange(min, max)}</span>
                    </div>
                    <p className="type-c1 text-ink-muted mt-1">{item.scope}</p>
                    <ul aria-label={`${item.name} 출처`}>
                      {item.sources.map((source) => (
                        <li key={source.url}>
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-11 items-center type-c1 text-primary underline"
                          >
                            {source.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p role="status" className="type-b1 text-ink-muted text-center">
              {emptyMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
