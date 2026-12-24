import type { ComponentMeta } from '@internal/mcp';
import type { SectionHeadProps } from '../../components/SectionHead';
import { defineProps } from '@internal/mcp';

type SectionHeadPropName = keyof SectionHeadProps;

export const meta: ComponentMeta<SectionHeadPropName> = {
  name: 'SectionHead',
  category: 'Sections',
  description:
    "A section's title across the whole column, with an optional pill above it and text under it. Its cells follow as the next element.",
  props: defineProps<SectionHeadPropName>({
    id: {
      description: 'For links to this part of the page, such as /#how.',
      type: 'string',
    },
    tag: {
      description: 'Words for the small pill above the title; it draws the SectionTag.',
      type: 'React.ReactNode',
    },
    title: {
      description: "The section's <h2>.",
      type: 'React.ReactNode',
      required: true,
    },
    text: {
      description: 'A line under the title.',
      type: 'React.ReactNode',
    },
  }),
  examples: [
    {
      title: 'Title with its cells',
      code: `<SectionHead id="how" tag="How it works" title="Three steps" />
<CellRow as="ol">…</CellRow>`,
    },
  ],
  related: ['SectionTag', 'CellRow', 'SplitRow', 'SectionGap'],
  keywords: ['section', 'title', 'heading', 'anchor'],
};
