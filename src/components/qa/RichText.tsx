import { ArrowRight, TriangleAlert } from 'lucide-react'
import { tokenize } from '@/utils/emphasis'

/** 금액·비율·기간은 굵은 primary 색, 주의 문구는 아이콘과 굵은 글자로 보인다 */
export function RichText({ text }: { text: string }) {
  return tokenize(text).map((token, i) => {
    switch (token.type) {
      case 'value':
        return (
          <strong key={i} className="font-bold text-primary">
            {token.text}
          </strong>
        )
      case 'warning':
        return (
          <strong key={i} className="font-bold text-danger whitespace-nowrap">
            <TriangleAlert className="inline w-4 h-4 mr-0.5 -mt-0.5" strokeWidth={2.25} aria-hidden="true" />
            {token.text}
          </strong>
        )
      case 'arrow':
        return (
          <span key={i}>
            <ArrowRight className="inline w-4 h-4 -mt-0.5 text-ink-muted" aria-hidden="true" />
            <span className="sr-only">{token.text}</span>
          </span>
        )
      default:
        return <span key={i}>{token.text}</span>
    }
  })
}
