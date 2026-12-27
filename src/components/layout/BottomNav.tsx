import clsx from 'clsx'
import { useNavItems } from '@/hooks/useNavItems'

/** 768px 미만에서만 보인다. 넓은 화면은 Header 의 TopNav 를 쓴다 */
export function BottomNav() {
  const items = useNavItems()

  return (
    <nav aria-label="하단 메뉴" className="fixed bottom-0 inset-x-0 bg-white border-t border-line z-50 md:hidden">
      <div className="flex mx-auto w-full max-w-[430px]">
        {items.map(({ id, label, Icon, badge, stateClass, strokeWidth, buttonProps }) => (
          <button
            key={id}
            {...buttonProps}
            className={clsx(
              'relative flex-1 flex flex-col items-center justify-center h-16 gap-1 transition-colors',
              stateClass,
            )}
          >
            <span className="relative">
              <Icon size={22} strokeWidth={strokeWidth} />
              {badge !== null && (
                <span className="absolute -top-1.5 -right-3 min-w-[18px] h-[18px] bg-primary text-white text-[12px] font-bold rounded-full flex items-center justify-center px-1">
                  {badge}
                </span>
              )}
            </span>
            <span className="text-[12px]">{label}</span>
          </button>
        ))}
      </div>
      <div className="h-safe-area-inset-bottom" />
    </nav>
  )
}
