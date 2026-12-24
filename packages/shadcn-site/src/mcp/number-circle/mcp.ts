import type { ComponentMeta } from '@internal/mcp';
import type { NumberCircleProps } from '../../components/NumberCircle';
import { defineProps } from '@internal/mcp';

type NumberCirclePropName = keyof NumberCircleProps;

export const meta: ComponentMeta<NumberCirclePropName> = {
  name: 'NumberCircle',
  category: 'Sections',
  description: "A step's number in a circle.",
  props: defineProps<NumberCirclePropName>({
    children: { description: 'The number.', type: 'number', required: true },
  }),
  examples: [
    {
      title: 'In a step',
      code: `<li>
  <NumberCircle>{1}</NumberCircle>
  <h3 className={h3ClassName}>Write it down</h3>
</li>`,
    },
  ],
  notes: [
    'Hidden from screen readers; put it in an ordered list (CellRow as="ol"), which says the order.',
  ],
  related: ['CellRow'],
  keywords: ['number', 'step', 'circle', 'how it works'],
};
