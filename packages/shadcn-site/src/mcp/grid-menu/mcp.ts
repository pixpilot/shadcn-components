import type { ComponentMeta } from '@internal/mcp';
import { menuProps } from '../menu-props';

export const meta: ComponentMeta<keyof typeof menuProps> = {
  name: 'GridMenu',
  category: 'Phone menus',
  description:
    'Comes down from the header over the page: two links a row, four on a tablet.',
  props: menuProps,
  examples: [
    {
      title: 'In the header',
      code: `<SiteHeader name="Acme" links={links} menu={GridMenu} />`,
    },
  ],
  notes: ['Pass the component itself to SiteHeader; it gives it every prop.'],
  related: ['SiteHeader', 'MenuScreen'],
  keywords: ['mobile menu', 'phone menu', 'navigation', 'grid', 'dropdown', 'panel'],
};
