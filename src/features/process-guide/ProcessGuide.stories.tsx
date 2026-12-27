import type { Meta, StoryObj } from '@storybook/react'
import { ProcessGuide } from './ProcessGuide'

const meta: Meta<typeof ProcessGuide> = {
  title: 'Features/ProcessGuide',
  component: ProcessGuide,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof ProcessGuide>

export const Default: Story = {}
export const Wide: Story = {
  parameters: {
    viewport: {
      viewports: { wide: { name: 'Wide (1024px)', styles: { width: '1024px', height: '812px' } } },
      defaultViewport: 'wide',
    },
  },
}
