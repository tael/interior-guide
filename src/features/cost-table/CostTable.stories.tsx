import type { Meta, StoryObj } from '@storybook/react'
import { CostTable } from './CostTable'

const meta: Meta<typeof CostTable> = {
  title: 'Features/CostTable',
  component: CostTable,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof CostTable>

export const All: Story = {}
export const Flooring: Story = { args: { category: '바닥재' } }
export const Wide: Story = {
  parameters: {
    viewport: {
      viewports: { wide: { name: 'Wide (1024px)', styles: { width: '1024px', height: '812px' } } },
      defaultViewport: 'wide',
    },
  },
}
