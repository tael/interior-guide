import clsx from 'clsx'
import type { GeneratedImageInfo } from '@/constants/categoryImages'

interface Props {
  image: GeneratedImageInfo
  loading?: 'eager' | 'lazy'
  className?: string
}

export function GeneratedImage({ image, loading = 'lazy', className }: Props) {
  return (
    <figure className={clsx(className)}>
      <img
        src={`${import.meta.env.BASE_URL}images/${image.file}`}
        alt={image.alt}
        width={1200}
        height={800}
        loading={loading}
        className="w-full h-[180px] object-cover rounded-xl"
      />
      <figcaption className="mt-1 text-right text-[12px] text-ink-muted">AI 생성 이미지</figcaption>
    </figure>
  )
}
