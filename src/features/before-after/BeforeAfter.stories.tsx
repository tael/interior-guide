import type { Meta, StoryObj } from '@storybook/react'
import { BeforeAfter } from './BeforeAfter'
import { COMPARISONS } from './data'

const meta: Meta<typeof BeforeAfter> = {
  title: 'Features/BeforeAfter',
  component: BeforeAfter,
  parameters: { layout: 'padded' },
  args: { comparison: COMPARISONS[0] },
}
export default meta
type Story = StoryObj<typeof BeforeAfter>

export const Default: Story = {}
export const All: Story = {
  render: () => (
    <div className="grid gap-6 md:grid-cols-2">
      {COMPARISONS.map((comparison) => (
        <BeforeAfter key={comparison.categoryId} comparison={comparison} />
      ))}
    </div>
  ),
}
export const Wide: Story = {
  ...All,
  parameters: {
    viewport: {
      viewports: { wide: { name: 'Wide (1024px)', styles: { width: '1024px', height: '812px' } } },
      defaultViewport: 'wide',
    },
  },
}
