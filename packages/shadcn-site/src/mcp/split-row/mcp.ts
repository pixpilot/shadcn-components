import type { ComponentMeta } from '@internal/mcp';
import type { SplitRowProps } from '../../components/SplitRow';
import { defineProps } from '@internal/mcp';

type SplitRowPropName = keyof SplitRowProps;

export const meta: ComponentMeta<SplitRowPropName> = {
  name: 'SplitRow',
  category: 'Sections',
  description:
    'What a section is about on the left, the section itself on the right; on a phone, one under the other.',
  props: defineProps<SplitRowPropName>({
    id: {
      description: 'For links to this part of the page.',
      type: 'string',
    },
    head: {
      description: 'The left side, usually a SectionTag and an <h2>.',
      type: 'React.ReactNode',
      required: true,
    },
    className: {
      description: "The right side's; it has no space of its own around its content.",
      type: 'string',
    },
    children: {
      description: 'The right side.',
      type: 'React.ReactNode',
      required: true,
    },
  }),
  examples: [
    {
      title: 'Questions',
      code: `<SplitRow
  id="questions"
  head={
    <>
      <SectionTag>Questions</SectionTag>
      <h2 className={h2ClassName}>Good to know</h2>
    </>
  }
>
  <QuestionList items={questions} firstOpen />
</SplitRow>`,
    },
    {
      title: 'Plain words on the right',
      code: `<SplitRow head={<h2 className={h2ClassName}>About us</h2>} className="p-9">
  <p>…</p>
</SplitRow>`,
    },
  ],
  related: ['QuestionList', 'SectionTag', 'SectionHead', 'CellRow'],
  keywords: ['split', 'two columns', 'section', 'faq', 'side by side'],
};
