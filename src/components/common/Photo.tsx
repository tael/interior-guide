import clsx from 'clsx'
import type { PhotoInfo } from '@/constants/categoryImages'

interface Props {
  image: PhotoInfo
  /** 바로 옆 글자가 같은 내용을 말하는 작은 사진은 화면 낭독에서 뺀다 */
  decorative?: boolean
  loading?: 'eager' | 'lazy'
  className?: string
}

/** 부모 상자를 채운다. 크기는 부모가 정해 화면이 밀리지 않게 한다 */
export function Photo({ image, decorative = false, loading = 'lazy', className }: Props) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${image.file}`}
      alt={decorative ? '' : image.alt}
      width={1200}
      height={800}
      loading={loading}
      className={clsx('w-full h-full object-cover', className)}
    />
  )
}
