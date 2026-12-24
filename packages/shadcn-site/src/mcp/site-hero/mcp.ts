import type { ComponentMeta } from '@internal/mcp';
import type { SiteHeroProps } from '../../components/SiteHero';
import { defineProps } from '@internal/mcp';

type SiteHeroPropName = keyof SiteHeroProps;

export const meta: ComponentMeta<SiteHeroPropName> = {
  name: 'SiteHero',
  category: 'Page',
  description:
    'The top of the home page: title and text on the left, your picture on the right, and what to do first below.',
  props: defineProps<SiteHeroPropName>({
    title: {
      description: "The page's <h1>.",
      type: 'React.ReactNode',
      required: true,
    },
    text: {
      description: 'A sentence or two under the title.',
      type: 'React.ReactNode',
    },
    picture: {
      description:
        "The app's own drawing or animation, on the right; under the words when there is no room.",
      type: 'React.ReactNode',
    },
    children: {
      description:
        'What to do first, across the whole column: a button, a box to type in.',
      type: 'React.ReactNode',
    },
  }),
  examples: [
    {
      title: 'Hero with a button',
      code: `<SiteHero title="One line about Acme." text="And a second." picture={<Picture />}>
  <Link href="/login" className={mainButtonClassName}>Get started</Link>
</SiteHero>`,
    },
  ],
  notes: ['For the home page. Other pages start with PageTop.'],
  related: ['PageTop', 'ClosingBoard', 'ClassNames'],
  keywords: ['hero', 'home page', 'landing page', 'headline', 'call to action', 'title'],
};
