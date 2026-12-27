import { useState } from 'react'
import { Calculator, ChevronDown } from 'lucide-react'
import clsx from 'clsx'
import { formatManwon } from '@/utils/money'
import { useQAStore } from '@/stores/qaStore'

interface WorkType {
  id: string
  label: string
  minPerPy: number
  maxPerPy: number
  unit: string
}

const WORK_TYPES: WorkType[] = [
  { id: 'dob-silk', label: '도배 (실크)', minPerPy: 5, maxPerPy: 9, unit: '만원/평' },
  { id: 'dob-paper', label: '도배 (합지)', minPerPy: 3, maxPerPy: 5, unit: '만원/평' },
  { id: 'floor-maru', label: '마루 시공', minPerPy: 6, maxPerPy: 12, unit: '만원/평' },
  { id: 'floor-jangpan', label: '장판 시공', minPerPy: 2, maxPerPy: 5, unit: '만원/평' },
  { id: 'tile', label: '타일 시공', minPerPy: 8, maxPerPy: 25, unit: '만원/평' },
  { id: 'paint', label: '도장 (페인트)', minPerPy: 4, maxPerPy: 10, unit: '만원/평' },
]

const MIN_AREA = 1
const MAX_AREA = 300
// 숫자와 소수점만, 소수는 1자리까지
const AREA_PATTERN = /^\d*(\.\d?)?$/

export function CostCalc() {
  const open = useQAStore((s) => s.calcOpen)
  const setOpen = useQAStore((s) => s.setCalcOpen)
  const [area, setArea] = useState('')
  const [rejected, setRejected] = useState(false)
  const [workId, setWorkId] = useState(WORK_TYPES[0].id)

  const work = WORK_TYPES.find((w) => w.id === workId)!
  const py = Number(area)
  const valid = py >= MIN_AREA && py <= MAX_AREA
  const notice = rejected
    ? '숫자와 소수점만 입력할 수 있어요. 소수는 1자리까지예요'
    : area !== '' && !valid
      ? `${MIN_AREA}평에서 ${MAX_AREA}평 사이로 입력해 주세요`
      : null

  const handleArea = (value: string) => {
    const accepted = AREA_PATTERN.test(value)
    setRejected(!accepted)
    if (accepted) setArea(value)
  }

  return (
    <div className="mb-4">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between bg-primary-soft border border-line rounded-2xl px-4 py-3 text-sm text-primary font-medium"
      >
        <span className="flex items-center gap-2"><Calculator className="w-4 h-4" aria-hidden="true" /> 공사 비용 간단 계산기</span>
        <ChevronDown className={clsx('w-4 h-4 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>

      {open && (
        <div className="bg-white border border-line rounded-2xl p-4 mt-2 shadow-sm">
          <div className="mb-3">
            <label className="text-xs font-semibold text-ink block mb-1.5">공사 종류</label>
            <div className="grid grid-cols-3 gap-1.5">
              {WORK_TYPES.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWorkId(w.id)}
                  aria-pressed={workId === w.id}
                  className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl text-xs transition-all border-2"
                  style={{
                    borderColor: workId === w.id ? 'var(--color-primary)' : 'transparent',
                    backgroundColor: workId === w.id ? 'var(--color-primary-soft)' : 'var(--color-canvas)',
                  }}
                >
                  <span className="text-center leading-tight text-ink-soft">{w.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="calc-area" className="text-xs font-semibold text-ink block mb-1.5">
              면적 (평)
            </label>
            <input
              id="calc-area"
              type="text"
              inputMode="decimal"
              value={area}
              onChange={(e) => handleArea(e.target.value)}
              aria-invalid={notice !== null}
              aria-describedby={notice ? 'calc-area-notice' : undefined}
              placeholder="예: 25"
              className="w-full px-4 py-2.5 bg-canvas rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
            {notice && (
              <p id="calc-area-notice" role="alert" className="text-xs text-primary mt-1.5">
                {notice}
              </p>
            )}
          </div>

          {valid ? (
            <div className="bg-primary-soft rounded-xl p-3 text-center">
              <p className="text-xs text-ink-soft mb-1">{py}평 {work.label} 예상 비용</p>
              <p className="text-xl font-bold text-primary">
                {formatManwon(Math.round(py * work.minPerPy))} – {formatManwon(Math.round(py * work.maxPerPy))}
              </p>
              <p className="text-xs text-ink-muted mt-1">
                자재·업체·지역에 따라 차이 있음. 반드시 견적 비교 권장.
              </p>
            </div>
          ) : (
            <div className="bg-canvas rounded-xl p-3 text-center text-xs text-ink-muted">
              면적을 입력하면 예상 비용이 표시됩니다
            </div>
          )}
        </div>
      )}
    </div>
  )
}
