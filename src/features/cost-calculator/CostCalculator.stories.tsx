import type { Meta, StoryObj } from '@storybook/react'
import { userEvent, within } from '@storybook/test'
import { CostCalculator } from './CostCalculator'

const meta: Meta<typeof CostCalculator> = {
  title: 'Features/CostCalculator',
  component: CostCalculator,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof CostCalculator>

const fill: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  await userEvent.click(canvas.getByRole('button', { name: '강마루' }))
  await userEvent.click(canvas.getByRole('button', { name: '욕실 전체 수리' }))
  await userEvent.type(canvas.getByLabelText('면적'), '25')
}

export const Empty: Story = {}
export const Filled: Story = { play: fill }
export const InvalidArea: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: '장판' }))
    await userEvent.type(canvas.getByLabelText('면적'), '301')
  },
}
export const Wide: Story = {
  play: fill,
  parameters: {
    viewport: {
      viewports: { wide: { name: 'Wide (1024px)', styles: { width: '1024px', height: '812px' } } },
      defaultViewport: 'wide',
    },
  },
}
