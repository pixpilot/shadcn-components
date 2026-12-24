import type { ComponentMeta } from '@internal/mcp';
import type { CellRowProps } from '../../components/CellRow';
import { defineProps } from '@internal/mcp';

type CellRowPropName = keyof CellRowProps;

export const meta: ComponentMeta<CellRowPropName> = {
  name: 'CellRow',
  category: 'Sections',
  description:
    'Two or three cells side by side that share a hairline; on a phone, one under the other. For features, steps and examples.',
  props: defineProps<CellRowPropName>({
    as: {
      description: 'Use ol when the order counts; its cells are then <li>.',
      type: "'div' | 'ol'",
      defaultValue: '"div"',
      values: ['div', 'ol'],
    },
    columns: {
      description: 'How many cells a row has from 921 px up.',
      type: '2 | 3',
      defaultValue: '3',
      values: ['2', '3'],
    },
    children: {
      description: 'One element per cell.',
      type: 'React.ReactNode',
      required: true,
    },
  }),
  examples: [
    {
      title: 'Numbered steps',
      code: `<CellRow as="ol">
  {steps.map((step, index) => (
    <li key={step.title} className="min-[921px]:pt-9">
      <NumberCircle>{index + 1}</NumberCircle>
      <h3 className={h3ClassName}>{step.title}</h3>
      <p className="text-muted-foreground">{step.text}</p>
    </li>
  ))}
</CellRow>`,
    },
    {
      title: 'Two cells',
      code: `<CellRow columns={2}>
  {items.map((item) => (
    <article key={item.title} className="min-[921px]:pt-8">
      <h3 className={h3ClassName}>{item.title}</h3>
      <p className="text-muted-foreground">{item.text}</p>
    </article>
  ))}
</CellRow>`,
    },
  ],
  notes: [
    'Cells have space at the sides and below. From 921 px up they have none above, so add it to each cell (min-[921px]:pt-9).',
  ],
  related: ['SectionHead', 'NumberCircle', 'SmallCells', 'SplitRow'],
  keywords: ['cells', 'columns', 'grid', 'cards', 'features', 'steps', 'how it works'],
};
