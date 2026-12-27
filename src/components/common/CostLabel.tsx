import clsx from 'clsx'
import type { AnswerCost } from '@/utils/parseAnswer'

const SIZES = {
  sm: 'text-[14px]',
  md: 'text-[20px]',
  lg: 'text-[26px]',
  xl: 'text-[32px]',
}

interface Props {
  cost: AnswerCost
  size?: keyof typeof SIZES
  /** 조건을 몇 줄까지 보일지 */
  clamp?: 1 | 2 | 'none'
}

/** 비용 범위와 그 금액의 조건 */
export function CostLabel({ cost, size = 'md', clamp = 1 }: Props) {
  return (
    <span className="block">
      <span className={clsx('block font-extrabold leading-tight tracking-tight text-primary tabular-nums', SIZES[size])}>
        {cost.value}
      </span>
      {cost.condition && (
        <span
          className={clsx(
            'mt-0.5 text-ink-muted break-keep',
            clamp === 'none' ? 'block text-[14px]' : 'text-[12px]',
            clamp === 1 && 'block truncate',
            clamp === 2 && 'line-clamp-2',
          )}
        >
          {cost.condition}
        </span>
      )}
    </span>
  )
}
