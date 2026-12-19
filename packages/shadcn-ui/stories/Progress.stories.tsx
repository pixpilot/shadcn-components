import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@pixpilot/shadcn';

/**
 * Plain shadcn/ui progress bar from `@pixpilot/shadcn`, on Radix Progress.
 */
const meta = {
  title: 'shadcn/Progress',
  component: Progress,
  args: {
    value: 40,
    className: 'w-72',
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: { value: 0 },
};

export const Complete: Story = {
  args: { value: 100 },
};
