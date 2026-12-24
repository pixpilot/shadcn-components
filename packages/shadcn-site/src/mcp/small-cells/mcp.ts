import type { ComponentMeta } from '@internal/mcp';
import type { SmallCellsProps } from '../../components/SmallCells';
import { defineProps } from '@internal/mcp';

type SmallCellsPropName = keyof SmallCellsProps;

export const meta: ComponentMeta<SmallCellsPropName> = {
  name: 'SmallCells',
  category: 'Sections',
  description:
    'Small cells, five a row (two on a phone), each an icon and a name: tools, formats, integrations.',
  props: defineProps<SmallCellsPropName>({
    items: {
      description:
        'The cells. Labels must differ. Icons are about 26 px and drawn with currentColor, so they work in dark and light.',
      type: 'readonly SmallCell[] ({ label: string; icon: React.ReactNode })',
      required: true,
    },
  }),
  examples: [
    {
      title: 'Icons and names',
      code: `<SmallCells
  items={[
    { label: 'Lists', icon: <List size={26} /> },
    { label: 'Pictures', icon: <Image size={26} /> },
  ]}
/>`,
    },
  ],
  notes: ['A number of items that divides by ten fills every row, on a phone too.'],
  related: ['CellRow', 'SectionGap'],
  keywords: ['icons', 'grid', 'features', 'integrations', 'logos'],
};
