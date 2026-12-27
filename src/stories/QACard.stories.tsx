import type { Meta, StoryObj } from '@storybook/react'
import { AnswerBody } from '../components/qa/AnswerBody'
import { QACard } from '../components/qa/QACard'
import { QALeadCard } from '../components/qa/QALeadCard'

const meta: Meta<typeof QACard> = {
  title: 'Components/QACard',
  component: QACard,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof QACard>

const sampleItem = {
  id: 'story-001',
  category: '도배',
  question: '도배 비용이 얼마나 드나요?',
  answer: '일반 아파트 기준으로 방 1개(약 4.5평) 합지 도배는 15만–20만원, 실크 도배는 25만–35만원 정도입니다.',
  costLabel: '방 1개(약 4.5평), 합지 기준',
  tags: ['도배', '비용', '합지'],
  likes: 142,
  isFeatured: true,
  relatedLinks: [
    { title: '도배 비용 유튜브', url: 'https://youtube.com', type: 'youtube' as const },
  ],
}

export const Default: Story = { args: { item: sampleItem } }
export const Lead: Story = {
  args: { item: sampleItem },
  render: ({ item }) => <QALeadCard item={item} />,
}
export const Answer: Story = {
  args: {
    item: {
      ...sampleItem,
      costLabel: '재료비 기준',
      answer:
        '순서: ① 가구와 바닥 보호. ② 기존 벽지 제거 - 물을 뿌려 불린다. ③ 새 벽지 부착, 24시간 건조 필수. 재료비는 3만–8만원 수준입니다.',
    },
  },
  render: ({ item }) => <AnswerBody answer={item.answer} costLabel={item.costLabel} />,
}
export const Compact: Story = { args: { item: sampleItem, compact: true } }
export const UserAdded: Story = {
  args: { item: { ...sampleItem, isUserAdded: true, isFeatured: false } },
}
