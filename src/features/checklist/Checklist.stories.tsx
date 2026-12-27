import type { Meta, StoryObj } from '@storybook/react'
import { userEvent, within } from '@storybook/test'
import { Checklist } from './Checklist'
import { clearChecked } from './storage'

const meta: Meta<typeof Checklist> = {
  title: 'Features/Checklist',
  component: Checklist,
  parameters: { layout: 'padded' },
  beforeEach: () => clearChecked(),
}
export default meta
type Story = StoryObj<typeof Checklist>

const check: Story['play'] = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const boxes = canvas.getAllByRole('checkbox')
  await userEvent.click(boxes[0])
  await userEvent.click(boxes[1])
}

export const Empty: Story = {}
export const Checked: Story = { play: check }
export const Wide: Story = {
  play: check,
  parameters: {
    viewport: {
      viewports: { wide: { name: 'Wide (1024px)', styles: { width: '1024px', height: '812px' } } },
      defaultViewport: 'wide',
    },
  },
}
