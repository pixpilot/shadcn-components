import type { ComponentMeta } from '@internal/mcp';

export const meta: ComponentMeta<never> = {
  name: 'SectionGap',
  category: 'Sections',
  description: 'An empty strip between two sections. Takes no props.',
  props: {},
  examples: [
    {
      title: 'Between sections',
      code: `<SmallCells items={items} />
<SectionGap />
<ClosingBoard title="Ready?" link={{ href: '/login', label: 'Get started' }} />`,
    },
  ],
  notes: ['The lines above and below it come from sectionsClassName on <main>.'],
  related: ['SectionHead', 'ClassNames'],
  keywords: ['gap', 'space', 'spacer', 'separator'],
};
