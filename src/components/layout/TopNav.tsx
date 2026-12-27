import clsx from 'clsx'
import { useNavItems } from '@/hooks/useNavItems'

/** 768px 부터 헤더 안에 보이는 메뉴 */
export function TopNav() {
  const items = useNavItems()

  return (
    <nav aria-label="상단 메뉴" className="hidden md:flex gap-1">
      {items.map(({ id, label, Icon, badge, stateClass, strokeWidth, buttonProps }) => (
        <button
          key={id}
          {...buttonProps}
          className={clsx(
            'flex items-center gap-1.5 min-h-11 px-3 rounded-xl text-[15px] transition-colors hover:bg-surface-alt',
            stateClass,
          )}
        >
          <Icon size={18} strokeWidth={strokeWidth} aria-hidden="true" />
          {label}
          {badge !== null && (
            <span className="min-w-[18px] h-[18px] bg-primary text-white text-[12px] font-bold rounded-full flex items-center justify-center px-1">
              {badge}
            </span>
          )}
        </button>
      ))}
    </nav>
  )
}
