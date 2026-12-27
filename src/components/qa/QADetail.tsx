import clsx from 'clsx'
import { Bookmark, ChevronLeft, ChevronRight, CirclePlay, ExternalLink, FileText, Link2, Share2, ThumbsUp } from 'lucide-react'
import { CategoryIcon } from '@/components/common/CategoryIcon'
import { Photo } from '@/components/common/Photo'
import { SectionTitle } from '@/components/common/SectionTitle'
import { AnswerBody } from '@/components/qa/AnswerBody'
import { CATEGORIES } from '@/constants/categories'
import { getCategoryImage } from '@/constants/categoryImages'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { SITE_NAME } from '@/constants/site'
import { useQAStore } from '@/stores/qaStore'
import type { QAItem, RelatedLink } from '@/types/qa'
import { parseAnswer } from '@/utils/parseAnswer'
import { getItemsByCategory, sortByRecommended } from '@/utils/search'

const RELATED_COUNT = 3

const LINK_TYPES = {
  youtube: { Icon: CirclePlay, label: '유튜브' },
  blog: { Icon: FileText, label: '블로그' },
  site: { Icon: Link2, label: '사이트' },
}

function LinkRow({ link }: { link: RelatedLink }) {
  const { Icon, label } = LINK_TYPES[link.type] ?? LINK_TYPES.site
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 min-h-14 py-2 active:text-primary"
    >
      <Icon className="w-5 h-5 shrink-0 text-primary" aria-hidden="true" />
      <span className="flex-1 min-w-0">
        <span className="block text-[15px] font-medium truncate">{link.title}</span>
        <span className="block text-[12px] text-ink-muted">{label}</span>
      </span>
      <ExternalLink className="w-4 h-4 shrink-0 text-ink-muted" aria-hidden="true" />
    </a>
  )
}

function RelatedRow({ item, onOpen }: { item: QAItem; onOpen: () => void }) {
  const { cost } = parseAnswer(item.answer)
  return (
    <button onClick={onOpen} className="w-full flex items-center gap-3 min-h-14 py-2.5 text-left active:text-primary">
      <span className="flex-1 min-w-0">
        <span className="block text-[15px] font-medium break-keep">{item.question}</span>
        {cost && <span className="block text-[14px] font-bold text-primary">{cost.value}</span>}
      </span>
      <ChevronRight className="w-5 h-5 shrink-0 text-ink-muted" aria-hidden="true" />
    </button>
  )
}

export function QADetail() {
  const {
    selectedItem: item,
    favorites,
    toggleFavorite,
    deleteUserQuestion,
    setSelectedItem,
    search,
    likesMap,
    toggleHelpful,
    userQuestions,
  } = useQAStore()

  if (!item) return null

  const category = CATEGORIES.find((c) => c.id === item.category)
  const isFav = favorites.includes(item.id)
  const isHelpful = (likesMap[item.id] ?? 0) > 0

  const relatedItems = sortByRecommended(
    getItemsByCategory([...KNOWLEDGE_BASE, ...userQuestions], item.category).filter((i) => i.id !== item.id),
  ).slice(0, RELATED_COUNT)

  const handleShare = async () => {
    const url = `https://tael.github.io/interior-guide/#share-${item.id}`
    const text = `[${SITE_NAME}] ${item.question}`
    if (navigator.share) {
      await navigator.share({ title: text, url })
    } else {
      await navigator.clipboard.writeText(`${text}\n${url}`)
      alert('링크를 복사했어요')
    }
  }

  const handleDelete = () => {
    if (confirm('이 질문을 삭제할까요?')) {
      deleteUserQuestion(item.id)
      setSelectedItem(null)
    }
  }

  const actionClass = (active: boolean) =>
    clsx(
      'flex-1 min-h-12 flex items-center justify-center gap-1.5 rounded-xl border text-[14px] font-semibold',
      active ? 'bg-primary-soft border-primary text-primary' : 'bg-white border-line text-ink-soft',
    )

  return (
    <div className="md:px-6">
      <button
        onClick={() => setSelectedItem(null)}
        className="hidden md:flex items-center gap-1 min-h-11 -ml-1 mb-1 pr-3 text-[14px] font-medium text-ink-soft"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" /> 이전 화면
      </button>

      {/* 질문이 길면 사진도 길어져 글자가 어두운 막 안에 남는다 */}
      <div className="relative min-h-[260px] flex items-end overflow-hidden bg-ink md:min-h-[360px] md:rounded-2xl">
        <Photo image={getCategoryImage(item.category)} loading="eager" className="absolute inset-0" />
        <div className="absolute inset-0 photo-scrim" />
        <div className="relative w-full px-4 pt-28 pb-4 text-white md:px-10 md:pt-40 md:pb-8">
          <p className="flex items-center gap-1.5 mb-1.5 text-[14px] font-semibold">
            <CategoryIcon name={category?.iconName ?? ''} className="w-4 h-4" />
            {category?.name ?? '기타'}
            {item.isFeatured && <span className="ml-1 px-2 py-0.5 rounded bg-white text-primary text-[12px]">추천</span>}
            {item.isUserAdded && (
              <span className="ml-1 px-2 py-0.5 rounded bg-white text-primary text-[12px]">내 질문</span>
            )}
          </p>
          <h2 className="text-[24px] font-bold leading-snug tracking-tight md:text-[34px]">{item.question}</h2>
        </div>
      </div>

      {/* 1024px 부터 본문 옆 열에 자료와 관련 질문을 둔다. 옆 열이 길어 남는 높이는 둘째 줄(1fr)이 받는다 */}
      <div className="px-4 pt-4 grid grid-cols-1 gap-7 md:w-full md:max-w-[720px] md:mx-auto md:px-0 md:pt-8 lg:max-w-none lg:grid-cols-[minmax(0,720px)_minmax(280px,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <div className="grid grid-cols-1 gap-7">
          <AnswerBody answer={item.answer} />

          <div className="flex gap-2">
            <button onClick={() => toggleHelpful(item.id)} aria-pressed={isHelpful} className={actionClass(isHelpful)}>
              <ThumbsUp className={clsx('w-4 h-4', isHelpful && 'fill-primary')} aria-hidden="true" />
              도움됐어요
            </button>
            <button onClick={() => toggleFavorite(item.id)} aria-pressed={isFav} className={actionClass(isFav)}>
              <Bookmark className={clsx('w-4 h-4', isFav && 'fill-primary')} aria-hidden="true" />
              {isFav ? '저장됨' : '저장'}
            </button>
            <button
              onClick={handleShare}
              aria-label="공유"
              className="w-12 h-12 shrink-0 flex items-center justify-center rounded-xl border border-line bg-white text-ink-soft"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {(item.relatedLinks.length > 0 || relatedItems.length > 0) && (
          <aside
            aria-label="관련 질문과 자료"
            className="grid grid-cols-1 content-start gap-7 lg:col-start-2 lg:row-start-1 lg:row-span-2"
          >
            {item.relatedLinks.length > 0 && (
              <section>
                <SectionTitle title="더 찾아보기" />
                <div className="border-y border-line divide-y divide-line">
                  {item.relatedLinks.map((link, i) => (
                    <LinkRow key={i} link={link} />
                  ))}
                </div>
              </section>
            )}

            {relatedItems.length > 0 && (
              <section>
                <SectionTitle title="함께 보면 좋은 질문" />
                <div className="border-y border-line divide-y divide-line">
                  {relatedItems.map((related) => (
                    <RelatedRow key={related.id} item={related} onOpen={() => setSelectedItem(related)} />
                  ))}
                </div>
              </section>
            )}
          </aside>
        )}

        {(item.tags.length > 0 || item.isUserAdded) && (
          <div className="grid grid-cols-1 content-start gap-7">
            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => search(tag)}
                    className="min-h-11 px-4 rounded-full bg-surface-alt text-[14px] font-medium text-ink-soft active:bg-primary-soft active:text-primary"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            )}

            {item.isUserAdded && (
              <button
                onClick={handleDelete}
                className="w-full min-h-12 text-[14px] font-semibold text-danger border border-line rounded-xl bg-white"
              >
                이 질문 삭제
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
