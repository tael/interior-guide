import { useState } from 'react'
import { CirclePlay, ExternalLink, FileText, Globe, Landmark, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { LinkCardData, LinkKind } from './types'

const KIND_META: Record<LinkKind, { label: string; Icon: LucideIcon }> = {
  youtube: { label: '유튜브', Icon: CirclePlay },
  blog: { label: '블로그', Icon: FileText },
  public: { label: '공공 자료', Icon: Landmark },
  web: { label: '웹 자료', Icon: Globe },
  search: { label: '검색', Icon: Search },
}

/** 유튜브는 없는 영상에도 폭 120px 대체 그림을 준다. mqdefault 의 정상 폭은 320px */
const YOUTUBE_PLACEHOLDER_WIDTH = 120

export function LinkCard({ link }: { link: LinkCardData }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const { label, Icon } = KIND_META[link.kind]
  const { thumbnailUrl } = link
  const showThumbnail = thumbnailUrl !== undefined && thumbnailUrl !== failedUrl

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full min-h-11 items-start gap-3 rounded-xl border border-line bg-white p-3 active:bg-primary-soft"
    >
      {showThumbnail ? (
        <img
          src={thumbnailUrl}
          alt=""
          width={320}
          height={180}
          loading="lazy"
          onError={() => setFailedUrl(thumbnailUrl)}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth === YOUTUBE_PLACEHOLDER_WIDTH) setFailedUrl(thumbnailUrl)
          }}
          className="aspect-video w-24 shrink-0 rounded-lg bg-surface-alt object-cover"
        />
      ) : (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft">
          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
        </span>
      )}

      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-start justify-between gap-2 text-[12px] text-ink-muted">
          <span className="flex min-w-0 flex-wrap items-center gap-x-2">
            <span className="flex shrink-0 items-center gap-1 font-semibold text-primary">
              {showThumbnail && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
              {label}
            </span>
            {link.source && <span className="min-w-0 break-words">{link.source}</span>}
          </span>
          <span className="flex shrink-0 items-center gap-1">
            새 창
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </span>

        <span className="text-[14px] font-semibold leading-snug text-ink break-keep wrap-anywhere">
          {link.title}
        </span>
        {link.query && (
          <span className="text-[14px] leading-snug text-ink break-keep">검색어: {link.query}</span>
        )}
        {link.point && (
          <span className="text-[14px] leading-normal text-ink-soft break-keep">
            <span className="font-semibold">볼 포인트</span> {link.point}
          </span>
        )}
      </span>
    </a>
  )
}
