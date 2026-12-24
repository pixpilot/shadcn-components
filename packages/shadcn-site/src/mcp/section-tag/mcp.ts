import type { ComponentMeta } from '@internal/mcp';
import type { SectionTagProps } from '../../components/SectionTag';
import { defineProps } from '@internal/mcp';

type SectionTagPropName = keyof SectionTagProps;

export const meta: ComponentMeta<SectionTagPropName> = {
  name: 'SectionTag',
  category: 'Sections',
  description: "The small pill above a section's title.",
  props: defineProps<SectionTagPropName>({
    children: {
      description: 'One to three words.',
      type: 'React.ReactNode',
      required: true,
    },
  }),
  examples: [
    {
      title: 'In a split row',
      code: `<SplitRow
  head={
    <>
      <SectionTag>Questions</SectionTag>
      <h2 className={h2ClassName}>Good to know</h2>
    </>
  }
>
  <QuestionList items={questions} />
</SplitRow>`,
    },
  ],
  notes: ['SectionHead draws it for you from its tag prop.'],
  related: ['SectionHead', 'SplitRow'],
  keywords: ['tag', 'pill', 'badge', 'eyebrow', 'label'],
};
