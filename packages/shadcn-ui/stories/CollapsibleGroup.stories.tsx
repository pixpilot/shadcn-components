import type { Meta, StoryObj } from '@storybook/react';

import { File, Folder, History } from 'lucide-react';

import { Button } from '../src/button';
import { CollapsibleGroup } from '../src/collapsible-group';

/**
 * A labelled group that opens and closes on click, with its content indented
 * along a line.
 */
const meta = {
  title: 'shadcn-ui/CollapsibleGroup',
  component: CollapsibleGroup,
  args: {
    label: 'Recents',
    icon: <History />,
    defaultOpen: true,
    className: 'w-64',
  },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CollapsibleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

function Item({ children }: { children: string }) {
  return (
    <Button variant="ghost" className="text-muted-foreground justify-start">
      {children}
    </Button>
  );
}

export const Default: Story = {
  render: (args) => (
    <CollapsibleGroup {...args}>
      <Item>pixpilot.store</Item>
      <Item>rehearsal-web</Item>
    </CollapsibleGroup>
  ),
};

/** Groups inside groups make a small tree. */
export const Nested: Story = {
  args: { label: 'src', icon: <Folder /> },
  render: (args) => (
    <CollapsibleGroup {...args}>
      <CollapsibleGroup label="components" icon={<Folder />}>
        <Button variant="ghost" className="text-muted-foreground justify-start">
          <File /> Button.tsx
        </Button>
      </CollapsibleGroup>
      <Button variant="ghost" className="text-muted-foreground justify-start">
        <File /> index.ts
      </Button>
    </CollapsibleGroup>
  ),
};
