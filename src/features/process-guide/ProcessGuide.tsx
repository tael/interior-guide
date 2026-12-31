import { useId, type MouseEvent } from 'react'
import clsx from 'clsx'
import { ChevronRight } from 'lucide-react'
import { Photo } from '@/components/common/Photo'
import { getRelatedQuestions } from './calc'
import { PROCESS_STEPS } from './data'

function CheckGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="min-w-0">
      <h4 className="type-c1 text-ink-muted mb-1">{title}</h4>
      <ul className="list-disc pl-4 type-b1 text-ink break-keep">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

interface Props {
  /** 화면 안에서 질문을 연다. 없으면 링크 주소로 이동한다 */
  onOpenQuestion?: (id: string) => void
}

export function ProcessGuide({ onOpenQuestion }: Props) {
  const id = useId()

  const handleClick = (event: MouseEvent, questionId: string) => {
    // 새 탭으로 여는 클릭은 브라우저에 맡긴다
    if (!onOpenQuestion || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onOpenQuestion(questionId)
  }

  return (
    <section aria-labelledby={`${id}-title`} className="@container">
      <h2 id={`${id}-title`} className="type-page text-ink mb-1">
        공사 순서 가이드
      </h2>
      <p className="type-b1 text-ink-soft mb-4">
        일반적인 아파트 리모델링 순서입니다. 순서가 바뀌면 재작업이 필요해 비용이 늘어납니다.
      </p>

      <ol className="flex flex-col gap-3">
        {PROCESS_STEPS.map((step, index) => (
          <li key={step.id} className="overflow-hidden rounded-xl border border-line bg-white @2xl:grid @2xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div className="flex aspect-[3/2] gap-0.5 @2xl:aspect-auto">
              {step.photos.map((photo) => (
                <div key={photo.file} className="relative min-w-0 flex-1 bg-surface-alt">
                  <Photo image={photo} loading={index < 2 ? 'eager' : 'lazy'} className={clsx('absolute inset-0', photo.position)} />
                </div>
              ))}
            </div>
            <div className="min-w-0 p-4">
              <h3 className="flex items-center gap-3 type-h2 text-ink mb-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft type-c1 text-primary">
                  {index + 1}
                </span>
                {step.title}
              </h3>

              <div className="grid gap-3 @2xl:grid-cols-3">
                <div className="min-w-0">
                  <h4 className="type-c1 text-ink-muted mb-1">하는 일</h4>
                  <p className="type-b1 text-ink">{step.work}</p>
                </div>
                <CheckGroup title="먼저 정할 것" items={step.decide} />
                <CheckGroup
                  title={index === PROCESS_STEPS.length - 1 ? '입주 전에 확인할 것' : '다음 공정 전에 확인할 것'}
                  items={step.check}
                />
              </div>

              <nav aria-label={`${step.title} 관련 질문`} className="mt-3 border-t border-line pt-2">
                <ul className="grid @2xl:grid-cols-2 @2xl:gap-x-4">
                  {getRelatedQuestions(step.questionIds).map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={(event) => handleClick(event, link.id)}
                        className="flex min-h-11 items-center justify-between gap-2 py-1 type-b1 text-primary"
                      >
                        <span className="min-w-0 break-keep">{link.question}</span>
                        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
