import type { ComponentMeta } from '@internal/mcp';
import type { PageTopProps } from '../../components/PageTop';
import { defineProps } from '@internal/mcp';

type PageTopPropName = keyof PageTopProps;

export const meta: ComponentMeta<PageTopPropName> = {
  name: 'PageTop',
  category: 'Page',
  description:
    "An inner page's title and first words (pricing, contact, guide), with something beside them if you like.",
  props: defineProps<PageTopPropName>({
    title: {
      description: "The page's <h1>.",
      type: 'React.ReactNode',
      required: true,
    },
    children: {
      description: 'The first words, under the title, as one or more <p>.',
      type: 'React.ReactNode',
    },
    aside: {
      description: 'Beside the words on dots, or under them on a phone.',
      type: 'React.ReactNode',
    },
  }),
  examples: [
    {
      title: 'Contact page',
      code: `<PageTop title="Contact" aside={<ContactCard />}>
  <p>Write to us about anything.</p>
</PageTop>`,
    },
  ],
  related: ['SiteHero', 'SectionHead', 'ClosingRow'],
  keywords: ['page header', 'title', 'heading', 'intro', 'pricing', 'contact'],
};
