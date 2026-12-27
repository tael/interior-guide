const numberFormat = new Intl.NumberFormat('ko-KR')

/** 만원 단위 정수를 "1억 2,000만원" 형태로 적는다 */
export function formatManwon(manwon: number): string {
  const eok = Math.floor(manwon / 10000)
  const rest = manwon % 10000
  if (eok === 0) return `${numberFormat.format(rest)}만원`
  if (rest === 0) return `${numberFormat.format(eok)}억원`
  return `${numberFormat.format(eok)}억 ${numberFormat.format(rest)}만원`
}
