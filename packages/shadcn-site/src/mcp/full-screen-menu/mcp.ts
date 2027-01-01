import type { ComponentMeta } from '@internal/mcp';
import { menuProps } from '../menu-props';

export const meta: ComponentMeta<keyof typeof menuProps> = {
  name: 'FullScreenMenu',
  category: 'Phone menus',
  description:
    'Fills the screen with large links, one per line, and the button at the bottom. The default menu.',
  props: menuProps,
  examples: [
    {
      title: 'In the header',
      code: `<SiteHeader name="Acme" links={links} menu={FullScreenMenu} />`,
    },
  ],
  notes: ['Pass the component itself to SiteHeader; it gives it every prop.'],
  related: ['SiteHeader', 'MenuScreen'],
  keywords: ['mobile menu', 'phone menu', 'navigation', 'full screen', 'large links'],
};
