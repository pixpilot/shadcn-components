import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@pixpilot/shadcn';

/**
 * Plain shadcn/ui loading placeholder from `@pixpilot/shadcn`.
 */
const meta = {
  title: 'shadcn/Skeleton',
  component: Skeleton,
  args: {
    className: 'h-4 w-48',
  },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Card: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-4 w-40" />
      </div>
    </div>
  ),
};
