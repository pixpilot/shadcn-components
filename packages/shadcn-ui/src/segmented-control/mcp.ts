import type { ComponentMeta, DocumentedProps } from '@internal/mcp';
import type { SegmentedControlProps } from './SegmentedControl';
import { defineProps } from '@internal/mcp';

// Derive the documented prop set from the component's own props type so that a
// new prop is a compile error until it is documented here. The props extend the
// native `div` props, so subtract that native surface. `defaultValue` is a
// native attribute name redefined as the first choice, so re-add it via the
// extra-props parameter.
type SegmentedControlDocumentedProps = DocumentedProps<
  SegmentedControlProps,
  'div',
  'defaultValue'
>;

export const meta: ComponentMeta<SegmentedControlDocumentedProps> = {
  name: 'SegmentedControl',
  category: 'Actions',
  description:
    'A compact pill-shaped switch between two or more choices, with the chosen one as a filled pill. One is always chosen. Composed with SegmentedControlItem.',
  props: defineProps<SegmentedControlDocumentedProps>({
    value: {
      description: 'The chosen segment, when controlled.',
      type: 'string',
    },
    defaultValue: {
      description: 'The segment chosen at first, when uncontrolled.',
      type: 'string',
    },
    onValueChange: {
      description:
        'Called when another segment is chosen, never with an empty value. Typed to the union of `value`.',
      type: '(value: string) => void',
    },
    disabled: {
      description: 'Disables every segment.',
      type: 'boolean',
      defaultValue: 'false',
    },
  }),
  notes: [
    'Give it an `aria-label` that names the choice.',
    'For panels of content that belong to each choice, use Tabs. To allow none or several, use ToggleGroup.',
  ],
  examples: [
    {
      title: 'Two views',
      code: '<SegmentedControl value={view} onValueChange={setView} aria-label="View">\n  <SegmentedControlItem value="list">List</SegmentedControlItem>\n  <SegmentedControlItem value="grid">Grid</SegmentedControlItem>\n</SegmentedControl>',
    },
  ],
  related: ['ToggleGroup', 'Tabs'],
  keywords: ['segmented', 'control', 'pill', 'switch', 'toggle', 'selection', 'mode'],
};
