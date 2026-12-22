import type { ComponentMeta, DocumentedProps } from '@internal/mcp';
import type { CollapsibleGroupProps } from './CollapsibleGroup';
import { defineProps } from '@internal/mcp';

type CollapsibleGroupDocumentedProps = DocumentedProps<CollapsibleGroupProps, 'div'>;

export const meta: ComponentMeta<CollapsibleGroupDocumentedProps> = {
  name: 'CollapsibleGroup',
  category: 'Navigation',
  description:
    'A labelled group that opens and closes on click, with its content indented along a line. For sidebar groups, trees and settings lists.',
  htmlElement: 'div',
  props: defineProps<CollapsibleGroupDocumentedProps>({
    label: {
      description: "The group's name, on the button that opens and closes it.",
      type: 'React.ReactNode',
      required: true,
    },
    icon: { description: 'Shown left of the label.', type: 'React.ReactNode' },
    defaultOpen: {
      description: 'Whether the group starts open, when uncontrolled.',
      type: 'boolean',
      defaultValue: 'false',
    },
    open: { description: 'Whether the group is open, when controlled.', type: 'boolean' },
    onOpenChange: {
      description: 'Called when the group opens or closes.',
      type: '(open: boolean) => void',
    },
    disabled: {
      description: 'Stops the group from being opened or closed.',
      type: 'boolean',
      defaultValue: 'false',
    },
    triggerClassName: 'Class name for the button.',
    contentClassName: 'Class name for the indented list.',
  }),
  notes: [
    'Put a CollapsibleGroup inside another for more levels.',
    'Closed content is not in the DOM.',
    'For navigation in a dashboard, pass a group to DashboardNavigationButtons from @pixpilot/shadcn-dashboard instead.',
  ],
  examples: [
    {
      title: 'Group of links',
      code: '<CollapsibleGroup label="Recents" icon={<History />} defaultOpen>\n  <Button variant="ghost" className="justify-start">pixpilot.store</Button>\n</CollapsibleGroup>',
    },
  ],
  related: ['Button'],
  keywords: ['collapsible', 'group', 'tree', 'accordion', 'sidebar', 'expand', 'nested'],
};
