import type { Meta, StoryObj } from '@storybook/react'
import { LinkCard } from './LinkCard'
import { RelatedLinks } from './RelatedLinks'

const meta: Meta<typeof RelatedLinks> = {
  title: 'Features/RelatedLinks',
  component: RelatedLinks,
  parameters: { layout: 'padded' },
  args: { item: { id: 'dem-001', relatedLinks: [] } },
}
export default meta
type Story = StoryObj<typeof RelatedLinks>

export const PublicAndWeb: Story = {}
export const Wide: Story = { parameters: { viewport: { defaultViewport: 'responsive' } } }
export const YoutubeVideo: Story = { args: { item: { id: 'pai-001', relatedLinks: [] } } }
export const YoutubeSearch: Story = { args: { item: { id: 'dob-003', relatedLinks: [] } } }
export const NaverSearch: Story = { args: { item: { id: 'dob-001', relatedLinks: [] } } }
export const UserAdded: Story = {
  args: {
    item: {
      id: 'user-1',
      isUserAdded: true,
      relatedLinks: [{ title: '직접 추가한 링크', url: 'https://example.com/', type: 'site' }],
    },
  },
}
export const Blog: Story = {
  render: () => (
    <LinkCard
      link={{
        kind: 'blog',
        title: '블로그 글 제목',
        source: '블로그명',
        url: 'https://example.com/',
        point: '글에서 확인할 내용',
      }}
    />
  ),
}
export const ThumbnailFailed: Story = {
  render: () => (
    <LinkCard
      link={{
        kind: 'youtube',
        title: '썸네일을 불러오지 못한 영상',
        source: '채널명',
        url: 'https://example.com/',
        point: '영상에서 확인할 내용',
        thumbnailUrl: 'https://example.invalid/none.jpg',
      }}
    />
  ),
}
