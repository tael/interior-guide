import { useMemo } from 'react'
import clsx from 'clsx'
import { CostLabel } from '@/components/common/CostLabel'
import { RichText } from '@/components/qa/RichText'
import { blocksAfterSummary, itemCost, parseAnswer,splitLabel, type AnswerStep } from '@/utils/parseAnswer'

const STEP_TITLE = /^([^.]{1,40}?)(?:\s[—-]\s|:\s)([\s\S]+)$/

/** 순서는 번호로 보이므로 항목 끝의 화살표는 뺀다 */
const withoutTrailingArrow = (text: string) => text.replace(/\s*→$/, '')

function Paragraph({ text }: { text: string }) {
  const labeled = splitLabel(text)
  return (
    <p className="text-[16px] leading-[1.75] text-ink-soft">
      {labeled ? (
        <>
          <strong className="font-bold text-ink">
            <RichText text={`${labeled.label}:`} />
          </strong>{' '}
          <RichText text={labeled.rest} />
        </>
      ) : (
        <RichText text={text} />
      )}
    </p>
  )
}

function StepCard({ step, number }: { step: AnswerStep; number: number }) {
  const text = withoutTrailingArrow(step.text)
  const titled = STEP_TITLE.exec(text)
  return (
    <li className="flex gap-3 bg-white border border-line rounded-xl p-4">
      <span
        aria-hidden="true"
        className="w-7 h-7 shrink-0 rounded-full bg-primary text-white text-[14px] font-bold flex items-center justify-center"
      >
        {number}
      </span>
      <div className="min-w-0 pt-0.5 text-[16px] leading-relaxed">
        {titled ? (
          <>
            <p className="font-bold text-ink">
              <RichText text={titled[1]} />
            </p>
            <p className="mt-1 text-ink-soft">
              <RichText text={titled[2]} />
            </p>
          </>
        ) : (
          <p className="text-ink">
            <RichText text={text} />
          </p>
        )}
      </div>
    </li>
  )
}

export function AnswerBody({ answer, costLabel }: { answer: string; costLabel?: string }) {
  const parsed = useMemo(() => parseAnswer(answer), [answer])
  const { blocks } = parsed
  const cost = itemCost({ costLabel }, parsed)
  // 단계 제목을 모은 요약은 바로 아래 단계 카드와 같은 글이라 싣지 않는다
  const [first] = blocks
  const summary = first?.type === 'paragraph' && first.text.startsWith(parsed.summary) ? parsed.summary : ''

  return (
    <div className="grid grid-cols-1 gap-6">
      {(cost || summary) && (
        <section aria-label="핵심 요약" className="bg-primary-soft rounded-xl p-4">
          {cost && (
            <div className={clsx(summary && 'pb-3 mb-3 border-b border-primary/20')}>
              <p className="text-[14px] font-semibold text-ink-soft mb-0.5">대표 비용</p>
              <CostLabel cost={cost} size="xl" clamp="none" />
            </div>
          )}
          {summary && <p className="text-[17px] font-semibold leading-relaxed text-ink">{summary}</p>}
        </section>
      )}

      <div className="grid grid-cols-1 gap-4">
        {blocksAfterSummary(parsed).map((block, i) =>
          block.type === 'paragraph' ? (
            <Paragraph key={i} text={block.text} />
          ) : (
            <ol key={i} className="grid gap-3">
              {block.items.map((step, n) => (
                <StepCard key={n} step={step} number={n + 1} />
              ))}
            </ol>
          ),
        )}
      </div>
    </div>
  )
}
