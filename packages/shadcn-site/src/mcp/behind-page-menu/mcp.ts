import type { ComponentMeta } from '@internal/mcp';
import { menuProps } from '../menu-props';

export const meta: ComponentMeta<keyof typeof menuProps> = {
  name: 'BehindPageMenu',
  category: 'Phone menus',
  description: 'The page becomes a small card at the left, with the menu beside it.',
  props: menuProps,
  examples: [
    {
      title: 'In the header',
      code: `<SiteHeader name="Acme" links={links} menu={BehindPageMenu} />`,
    },
  ],
  notes: [
    'Pass the component itself to SiteHeader; it gives it every prop.',
    'Needs `SiteShell` around the header, and theme.css: they move the page.',
    "It covers the header, so it shows the header's `account` too.",
  ],
  related: ['SiteHeader', 'MenuScreen'],
  keywords: ['mobile menu', 'phone menu', 'navigation', 'page aside', 'push', 'behind'],
};
