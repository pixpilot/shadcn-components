import type { ComponentMeta } from '@internal/mcp';
import { menuProps } from '../menu-props';

export const meta: ComponentMeta<keyof typeof menuProps> = {
  name: 'CardMenu',
  category: 'Phone menus',
  description: 'A small card under the menu button; most of the page stays in view.',
  props: menuProps,
  examples: [
    {
      title: 'In the header',
      code: `<SiteHeader name="Acme" links={links} menu={CardMenu} />`,
    },
  ],
  notes: ['Pass the component itself to SiteHeader; it gives it every prop.'],
  related: ['SiteHeader', 'MenuScreen'],
  keywords: ['mobile menu', 'phone menu', 'navigation', 'popover', 'card', 'dropdown'],
};
