import type { ComponentMeta } from '@internal/mcp';
import { menuProps } from '../menu-props';

export const meta: ComponentMeta<keyof typeof menuProps> = {
  name: 'SheetMenu',
  category: 'Phone menus',
  description: 'Comes up from the bottom, near the thumb, with an icon beside each link.',
  props: menuProps,
  examples: [
    {
      title: 'In the header',
      code: `<SiteHeader name="Acme" links={links} menu={SheetMenu} />`,
    },
  ],
  notes: [
    'Pass the component itself to SiteHeader; it gives it every prop.',
    "Icons come from each link's `icon`; without them it shows only the words.",
    "The bar at its top closes it when pressed; it can't be dragged.",
  ],
  related: ['SiteHeader', 'MenuScreen'],
  keywords: ['mobile menu', 'phone menu', 'navigation', 'bottom sheet', 'sheet', 'icons'],
};
