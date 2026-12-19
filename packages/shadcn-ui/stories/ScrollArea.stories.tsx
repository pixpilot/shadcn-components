import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea, ScrollBar, Separator } from '@pixpilot/shadcn';

/**
 * Plain shadcn/ui scroll area from `@pixpilot/shadcn`, on Radix Scroll Area.
 */
const meta = {
  title: 'shadcn/ScrollArea',
  component: ScrollArea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const ROW_COUNT = 40;
const CARD_COUNT = 12;
const rows = Array.from({ length: ROW_COUNT }, (_, i) => `Message ${i + 1}`);

export const Default: Story = {
  render: (args) => (
    <ScrollArea {...args} className="h-72 w-48 rounded-md border">
      <div className="p-4">
        {rows.map((row) => (
          <div key={row}>
            <div className="text-sm">{row}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  render: (args) => (
    <ScrollArea {...args} className="w-96 rounded-md border whitespace-nowrap">
      <div className="flex w-max gap-4 p-4">
        {rows.slice(0, CARD_COUNT).map((row) => (
          <div
            key={row}
            className="flex h-24 w-32 items-center justify-center rounded-md border text-sm"
          >
            {row}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
};
