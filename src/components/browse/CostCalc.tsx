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
    <div className="bg-white border border-line rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full min-h-14 flex items-center justify-between px-4 text-[16px] font-bold text-ink"
      >
        <span className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-primary" aria-hidden="true" /> 평수로 보는 비용 계산기
        </span>
        <ChevronDown
          className={clsx('w-5 h-5 text-ink-muted transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="px-4 pb-4 md:grid md:grid-cols-2 md:gap-x-6">
          <div className="mb-4 md:row-span-2 md:mb-0">
            <p className="text-[14px] font-semibold text-ink mb-2">공사 종류</p>
            <div className="grid grid-cols-3 gap-2">
              {WORK_TYPES.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWorkId(w.id)}
                  aria-pressed={workId === w.id}
                  className={clsx(
                    'min-h-11 px-1 rounded-lg border text-[14px] tracking-tight transition-colors',
                    workId === w.id
                      ? 'border-primary bg-primary-soft text-primary font-bold'
                      : 'border-line text-ink-soft',
                  )}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="calc-area" className="text-[14px] font-semibold text-ink block mb-2">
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
              className="field"
            />
            {notice && (
              <p id="calc-area-notice" role="alert" className="text-[14px] text-danger mt-1.5">
                {notice}
              </p>
            )}
          </div>

          {valid ? (
            <div className="bg-primary-soft rounded-lg p-4">
              <p className="text-[14px] text-ink-soft mb-1">{py}평 {work.label} 예상 비용</p>
              <p className="text-[24px] font-extrabold tracking-tight leading-tight text-primary break-keep">
                {formatManwon(Math.round(py * work.minPerPy))} – {formatManwon(Math.round(py * work.maxPerPy))}
              </p>
              <p className="text-[14px] text-ink-soft mt-1">자재, 업체, 지역에 따라 달라져요</p>
            </div>
          ) : (
            <p className="text-[14px] text-ink-muted">면적을 넣으면 예상 비용을 보여 드려요</p>
          )}
        </div>
      )}
    </div>
  )
}
