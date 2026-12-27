import { SectionTitle } from '@/components/common/SectionTitle'
import { CATEGORIES } from '@/constants/categories'
import { formatCostRange, getCostItems } from './calc'
import { COST_ITEMS } from './data'

interface CostTableProps {
  /** 생략하면 전체 항목을 보여준다 */
  category?: string
}

// 칸 폭이 좁으면 행마다 카드, 672px(@2xl) 이상이면 표로 보여준다.
// display 를 바꾸면 표 의미가 사라지는 브라우저가 있어 role 을 함께 적는다.
const CELL = 'block @2xl:table-cell @2xl:p-3 @2xl:align-top'
const LABEL = 'block type-c1 text-ink-muted mb-1 @2xl:hidden'
const HEADINGS = ['항목', '단위당 범위', '포함 범위', '출처와 확인 날짜']

export function CostTable({ category }: CostTableProps) {
  const items = getCostItems(COST_ITEMS, category)
  if (items.length === 0) return null

  const categoryName = CATEGORIES.find((c) => c.id === category)?.name

  return (
    <div className="@container">
      <table
        role="table"
        className="block w-full text-left break-words @2xl:table @2xl:table-fixed @2xl:border-collapse @2xl:bg-white"
      >
        <caption className="block text-left mb-3 @2xl:table-caption">
          {categoryName ? (
            <SectionTitle title={`${categoryName} 비용 비교`} />
          ) : (
            <h2 className="type-page text-ink">자재·공정 비용 비교</h2>
          )}
        </caption>
        <thead role="rowgroup" className="sr-only @2xl:not-sr-only @2xl:table-header-group">
          <tr role="row" className="@2xl:border-b @2xl:border-line">
            {HEADINGS.map((heading) => (
              <th key={heading} role="columnheader" scope="col" className="type-c1 text-ink-muted @2xl:p-3">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="flex flex-col gap-3 @2xl:table-row-group">
          {items.map((item) => (
            <tr
              key={item.id}
              role="row"
              className="flex flex-col gap-3 rounded-xl border border-line bg-white p-4 @2xl:table-row @2xl:rounded-none @2xl:border-x-0 @2xl:border-t-0"
            >
              <th role="rowheader" scope="row" className={`${CELL} type-h2 text-ink`}>
                {item.name}
              </th>
              <td role="cell" className={`${CELL} type-b1 font-semibold text-primary`}>
                <span className={LABEL} aria-hidden="true">{HEADINGS[1]}</span>
                {formatCostRange(item)}
              </td>
              <td role="cell" className={`${CELL} type-b1 text-ink-soft`}>
                <span className={LABEL} aria-hidden="true">{HEADINGS[2]}</span>
                {item.scope}
              </td>
              <td role="cell" className={CELL}>
                <span className={LABEL} aria-hidden="true">{HEADINGS[3]}</span>
                <ul>
                  {item.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-11 items-center type-b1 text-primary underline"
                      >
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="type-c1 text-ink-muted">확인 날짜 {item.checkedAt}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
