import { useState } from 'react'
import clsx from 'clsx'
import { Check } from 'lucide-react'
import { CategoryIcon } from '@/components/common/CategoryIcon'
import { CATEGORIES } from '@/constants/categories'
import { useQAStore } from '@/stores/qaStore'

const LABEL = 'block mb-2 text-[16px] font-bold text-ink'
const EMPTY_FORM = { category: '', question: '', answer: '', tags: '', linkUrl: '', linkTitle: '' }

const required = <span className="text-primary">*</span>

export function AddPage() {
  const { addUserQuestion, setActiveTab } = useQAStore()
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)

  const missing = [
    !form.category && '카테고리를 골라 주세요',
    form.question.trim().length < 5 && '질문을 5자 이상 적어 주세요',
    form.answer.trim().length < 10 && '답변을 10자 이상 적어 주세요',
  ].filter((reason): reason is string => Boolean(reason))
  const isValid = missing.length === 0

  const bind = (key: keyof typeof EMPTY_FORM) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) return

    const relatedLinks =
      form.linkUrl.trim() && form.linkTitle.trim()
        ? [{ title: form.linkTitle.trim(), url: form.linkUrl.trim(), type: 'site' as const }]
        : []

    addUserQuestion({
      category: form.category,
      question: form.question.trim(),
      answer: form.answer.trim(),
      tags: form.tags
        .split(/[,\s]+/)
        .map((t) => t.trim())
        .filter(Boolean),
      relatedLinks,
      isFeatured: false,
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="px-4 py-14 text-center md:px-0 md:max-w-[720px] md:mx-auto">
        <Check className="w-10 h-10 mx-auto mb-4 text-primary" aria-hidden="true" />
        <h2 className="type-h1 text-ink mb-1">질문을 추가했어요</h2>
        <p className="text-[14px] text-ink-muted mb-6">이 기기에 저장되고 검색 결과에도 나와요</p>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setForm(EMPTY_FORM)
              setSubmitted(false)
            }}
            className="flex-1 min-h-12 rounded-xl border border-line bg-white text-[15px] font-semibold text-ink-soft"
          >
            또 추가하기
          </button>
          <button
            onClick={() => setActiveTab('search')}
            className="flex-1 min-h-12 rounded-xl bg-primary text-white text-[15px] font-semibold active:bg-primary-strong"
          >
            처음으로 가기
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 pt-2 md:px-0 md:max-w-[720px] md:mx-auto">
      <p className="mb-6 text-[16px] leading-relaxed text-ink-soft">
        직접 겪은 공사 비용이나 방법을 적어 두세요. 이 기기에만 저장되고 검색할 때 함께 나와요.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-6">
        <div>
          <p id="add-category" className={LABEL}>
            카테고리 {required}
          </p>
          <div role="group" aria-labelledby="add-category" className="grid grid-cols-2 gap-2 md:grid-cols-5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={form.category === cat.id}
                onClick={() => setForm((f) => ({ ...f, category: cat.id }))}
                className={clsx(
                  'flex items-center gap-2 min-h-12 px-3 rounded-xl border text-[15px] transition-colors',
                  form.category === cat.id
                    ? 'border-primary bg-primary-soft text-primary font-bold'
                    : 'border-line bg-white text-ink-soft',
                )}
              >
                <CategoryIcon name={cat.iconName} className="w-5 h-5 text-primary" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="add-question" className={LABEL}>
            질문 {required}
          </label>
          <input
            id="add-question"
            type="text"
            {...bind('question')}
            placeholder="예: 베란다 방수 비용이 얼마나 드나요?"
            className="field"
            maxLength={100}
          />
          <p className="text-[12px] text-ink-muted mt-1 text-right">{form.question.length}/100</p>
        </div>

        <div>
          <label htmlFor="add-answer" className={LABEL}>
            답변 {required}
          </label>
          <textarea
            id="add-answer"
            {...bind('answer')}
            placeholder="비용, 면적, 자재처럼 기억나는 내용을 적어 주세요"
            rows={5}
            className="field resize-none"
            maxLength={1000}
          />
          <p className="text-[12px] text-ink-muted mt-1 text-right">{form.answer.length}/1000</p>
        </div>

        <div>
          <label htmlFor="add-tags" className={LABEL}>
            태그 <span className="text-[14px] font-normal text-ink-muted">선택, 쉼표로 구분</span>
          </label>
          <input
            id="add-tags"
            type="text"
            {...bind('tags')}
            placeholder="예: 방수, 비용, 베란다"
            className="field"
          />
        </div>

        <div>
          <label htmlFor="add-link" className={LABEL}>
            참고 링크 <span className="text-[14px] font-normal text-ink-muted">선택</span>
          </label>
          <input
            id="add-link"
            type="text"
            {...bind('linkTitle')}
            placeholder="링크 제목 (예: 도배 비용 블로그)"
            className="field mb-2"
          />
          <label htmlFor="add-link-url" className="sr-only">
            참고 링크 주소
          </label>
          <input
            id="add-link-url"
            type="url"
            {...bind('linkUrl')}
            placeholder="https://..."
            className="field"
          />
        </div>

        {!isValid && (
          <ul id="add-missing" className="-mb-3 text-[14px] text-ink-soft">
            {missing.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        )}

        <button
          type="submit"
          disabled={!isValid}
          aria-describedby={isValid ? undefined : 'add-missing'}
          className="w-full min-h-[52px] rounded-xl bg-primary text-white text-[16px] font-bold active:bg-primary-strong disabled:bg-surface-alt disabled:text-ink-muted disabled:cursor-not-allowed"
        >
          질문 추가하기
        </button>
      </form>
    </div>
  )
}
