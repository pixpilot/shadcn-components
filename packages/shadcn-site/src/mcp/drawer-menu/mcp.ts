import type { ComponentMeta } from '@internal/mcp';
import { menuProps } from '../menu-props';

export const meta: ComponentMeta<keyof typeof menuProps> = {
  name: 'DrawerMenu',
  category: 'Phone menus',
  description: 'Comes in from the right, with the links under group titles.',
  props: menuProps,
  examples: [
    {
      title: 'In the header',
      code: `<SiteHeader name="Acme" links={links} menu={DrawerMenu} />`,
    },
  ],
  notes: [
    'Pass the component itself to SiteHeader; it gives it every prop.',
    "Titles come from each link's `group`; without them it is one list.",
    "It covers the header, so it shows the header's `account` too.",
  ],
  related: ['SiteHeader', 'MenuScreen'],
  keywords: ['mobile menu', 'phone menu', 'navigation', 'drawer', 'sidebar', 'groups'],
};
