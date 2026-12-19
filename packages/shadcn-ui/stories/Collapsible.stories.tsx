import type { Meta, StoryObj } from '@storybook/react';
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@pixpilot/shadcn';
import { ChevronsUpDown } from 'lucide-react';

/**
 * Plain shadcn/ui collapsible from `@pixpilot/shadcn`, on Radix Collapsible.
 */
const meta = {
  title: 'shadcn/Collapsible',
  component: Collapsible,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Collapsible {...args} className="flex w-72 flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <h4 className="text-sm font-semibold">Thinking</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Toggle details">
            <ChevronsUpDown />
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-2 text-sm">Read the request</div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-md border px-4 py-2 text-sm">Looked up three sources</div>
        <div className="rounded-md border px-4 py-2 text-sm">Wrote the answer</div>
      </CollapsibleContent>
    </Collapsible>
  ),
};

export const Open: Story = {
  ...Default,
  args: { defaultOpen: true },
};
