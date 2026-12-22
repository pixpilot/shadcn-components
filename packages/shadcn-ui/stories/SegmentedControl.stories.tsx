import type { Meta, StoryObj } from '@storybook/react';

import * as React from 'react';

import { SegmentedControl, SegmentedControlItem } from '../src/segmented-control';

/**
 * A compact pill-shaped switch between a few choices. One is always chosen.
 */
const meta = {
  title: 'shadcn-ui/SegmentedControl',
  component: SegmentedControl,
  args: {
    'aria-label': 'View',
    disabled: false,
  },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: 'list',
    children: (
      <>
        <SegmentedControlItem value="list">List</SegmentedControlItem>
        <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
      </>
    ),
  },
};

type Period = 'day' | 'week' | 'month';

export const Controlled: Story = {
  render: function ControlledRender(args) {
    const [period, setPeriod] = React.useState<Period>('week');

    return (
      <SegmentedControl
        aria-label="Period"
        disabled={args.disabled}
        value={period}
        onValueChange={setPeriod}
      >
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
        <SegmentedControlItem value="month">Month</SegmentedControlItem>
      </SegmentedControl>
    );
  },
};

export const OneDisabled: Story = {
  args: {
    defaultValue: 'list',
    children: (
      <>
        <SegmentedControlItem value="list">List</SegmentedControlItem>
        <SegmentedControlItem value="grid" disabled>
          Grid
        </SegmentedControlItem>
      </>
    ),
  },
};
