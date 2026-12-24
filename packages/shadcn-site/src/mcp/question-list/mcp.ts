import type { ComponentMeta } from '@internal/mcp';
import type { QuestionListProps } from '../../components/QuestionList';
import { defineProps } from '@internal/mcp';

type QuestionListPropName = keyof QuestionListProps;

export const meta: ComponentMeta<QuestionListPropName> = {
  name: 'QuestionList',
  category: 'Sections',
  description:
    'Questions that open one by one to show their answers, without JavaScript.',
  props: defineProps<QuestionListPropName>({
    items: {
      description: 'The questions and answers, as plain text. Questions must differ.',
      type: 'readonly SiteQuestion[] ({ question: string; answer: string })',
      required: true,
    },
    firstOpen: {
      description: 'Whether the first question starts open.',
      type: 'boolean',
      defaultValue: 'false',
    },
  }),
  examples: [
    {
      title: 'In a split row',
      code: `<SplitRow head={<SectionTag>Questions</SectionTag>}>
  <QuestionList
    items={[{ question: 'Is it free?', answer: 'Yes, for one person.' }]}
    firstOpen
  />
</SplitRow>`,
    },
  ],
  related: ['SplitRow'],
  keywords: ['faq', 'questions', 'answers', 'accordion', 'details', 'collapsible'],
};
