import type { ComponentMeta } from '@internal/mcp';
import type { MenuScreenProps } from '../../components/menus/MenuScreen';
import { defineProps } from '@internal/mcp';

type MenuScreenPropName = keyof MenuScreenProps;

export const meta: ComponentMeta<MenuScreenPropName> = {
  name: 'MenuScreen',
  category: 'Phone menus',
  description:
    'The frame of a phone menu that fills the screen: the header on top, your links, the button at the bottom. For a menu of your own.',
  props: defineProps<MenuScreenPropName>({
    label: {
      description: "The name of the menu's `<nav>` for screen readers.",
      type: 'string',
      required: true,
    },
    bar: {
      description: "The header's own line, as the menu got it.",
      type: 'React.ReactNode',
      required: true,
    },
    action: { description: 'The button at the bottom.', type: 'React.ReactNode' },
    className: {
      description: "The links' own layout: gaps, padding, a grid.",
      type: 'string',
    },
    children: { description: 'The links.', type: 'React.ReactNode', required: true },
  }),
  examples: [
    {
      title: 'A menu of your own',
      code: `'use client';

import type { SiteMenuProps } from '@pixpilot/shadcn-site';
import { MenuScreen, SiteHeaderLinks } from '@pixpilot/shadcn-site';

export function NumberedMenu({ label, bar, action, ...links }: SiteMenuProps) {
  return (
    <MenuScreen label={label} bar={bar} action={action} className="gap-2 p-3.5">
      <SiteHeaderLinks
        links={links.links}
        linkComponent={links.linkComponent}
        pathname={links.pathname}
        className="flex flex-1 items-center rounded-xl border px-5 text-2xl"
      >
        {(link, index) => \`\${index + 1}. \${link.label}\`}
      </SiteHeaderLinks>
    </MenuScreen>
  );
}

// <SiteHeader menu={NumberedMenu} … />`,
    },
  ],
  notes: ['Any link inside closes the menu; the header does that.'],
  related: ['SiteHeader', 'SiteHeaderLinks', 'FullScreenMenu'],
  keywords: ['custom menu', 'mobile menu', 'phone menu', 'full screen'],
};
