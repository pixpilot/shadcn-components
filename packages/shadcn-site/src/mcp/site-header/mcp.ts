import type { ComponentMeta } from '@internal/mcp';
import type { SiteHeaderProps } from '../../components/SiteHeader';
import { defineProps } from '@internal/mcp';

type SiteHeaderPropName = keyof SiteHeaderProps;

export const meta: ComponentMeta<SiteHeaderPropName> = {
  name: 'SiteHeader',
  category: 'Layout',
  description:
    'The header of every public page: logo, name, links and account links. Under 1160 px the links move into a menu that opens over the page. A client component.',
  props: defineProps<SiteHeaderPropName>({
    logo: { description: 'Shown before the name.', type: 'React.ReactNode' },
    name: {
      description: "The app's name.",
      type: 'React.ReactNode',
      required: true,
    },
    links: {
      description: 'Up to about eight short ones fit on one line.',
      type: 'readonly SiteLink[] ({ href: string; label: string })',
      required: true,
    },
    account: {
      description:
        "The app's own last links: sign in, get started, dashboard. Stays outside the menu, so on a phone hide all but one.",
      type: 'React.ReactNode',
    },
    pathname: {
      description:
        'The address someone is on. The link with exactly this href is marked as the current page.',
      type: 'string',
    },
    homeHref: {
      description: 'Where the logo and name lead.',
      type: 'string',
      defaultValue: '"/"',
    },
    linkComponent: {
      description: "Draws the links; pass your router's own, such as next/link.",
      type: "'a' | React.ComponentType<SiteLinkComponentProps>",
      defaultValue: '"a"',
    },
    menu: {
      description:
        'How the phone menu looks: FullScreenMenu, GridMenu, SheetMenu, DrawerMenu, CardMenu, BehindPageMenu, or a component of your own that takes SiteMenuProps. The header does the opening, closing, focus and scroll lock.',
      type: 'SiteMenuComponent (React.ComponentType<SiteMenuProps>)',
      defaultValue: 'FullScreenMenu',
    },
    menuAction: {
      description:
        'A button in the menu, such as "Get started", for what has no room in a phone\'s header. May draw nothing, for example for someone signed in.',
      type: 'React.ReactNode',
    },
    navigationLabel: {
      description: "The row of links' name for screen readers.",
      type: 'string',
      defaultValue: '"Main"',
    },
    menuLabel: {
      description: "The menu's and its button's name for screen readers.",
      type: 'string',
      defaultValue: '"Menu"',
    },
    closeMenuLabel: {
      description: "The close button's name for screen readers.",
      type: 'string',
      defaultValue: '"Close menu"',
    },
  }),
  examples: [
    {
      title: 'Your own header, with Next.js',
      code: `'use client';

import { SiteHeader } from '@pixpilot/shadcn-site';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Header() {
  return (
    <SiteHeader
      logo={<Logo />}
      name="Acme"
      links={[{ href: '/pricing', label: 'Pricing' }]}
      account={<AccountLinks />}
      pathname={usePathname()}
      linkComponent={Link}
    />
  );
}`,
    },
    {
      title: 'Another menu, with a button in it',
      code: `<SiteHeader
  name="Acme"
  links={links}
  menu={DrawerMenu}
  menuAction={<Link href="/login" className={mainButtonClassName}>Get started</Link>}
/>`,
    },
  ],
  notes: [
    "It needs the current path and your router's link, so wrap it in a small client component of your own; the page stays a server component.",
  ],
  related: [
    'SiteShell',
    'SiteFooter',
    'FullScreenMenu',
    'GridMenu',
    'SheetMenu',
    'DrawerMenu',
    'CardMenu',
    'BehindPageMenu',
    'MenuScreen',
  ],
  keywords: ['header', 'navigation', 'navbar', 'menu', 'mobile menu', 'links', 'logo'],
};
