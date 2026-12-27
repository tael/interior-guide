import type { Meta, StoryObj } from '@storybook/react'
import { Header } from '../components/layout/Header'

const meta: Meta<typeof Header> = {
  title: 'Layout/Header',
  component: Header,
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof Header>

export const Default: Story = {}

/** 상단 네비게이션과 추가 버튼이 함께 보인다 */
export const Desktop: Story = {
  parameters: { viewport: { defaultViewport: 'desktop' } },
}
