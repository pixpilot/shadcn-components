import type { SiteLink, SiteMenuComponent, SiteMenuProps } from '../src';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  BehindPageMenu,
  CardMenu,
  DrawerMenu,
  FullScreenMenu,
  GridMenu,
  MenuScreen,
  SheetMenu,
  SiteHeader,
  SiteHeaderLinks,
  SiteShell,
} from '../src';

const links: SiteLink[] = [
  { href: '#pricing', label: 'Pricing', group: 'Product', icon: <svg data-icon="" /> },
  { href: '#guide', label: 'Guide', group: 'Help' },
  { href: '#examples', label: 'Examples', group: 'Product' },
];

function OwnMenu({ label, bar, action, ...rest }: SiteMenuProps) {
  return (
    <MenuScreen label={label} bar={bar} action={action}>
      <SiteHeaderLinks
        links={rest.links}
        linkComponent={rest.linkComponent}
        pathname={rest.pathname}
      >
        {({ label: words }, index) => `${index + 1}. ${words}`}
      </SiteHeaderLinks>
    </MenuScreen>
  );
}

const menus: [string, SiteMenuComponent][] = [
  ['FullScreenMenu', FullScreenMenu],
  ['GridMenu', GridMenu],
  ['SheetMenu', SheetMenu],
  ['DrawerMenu', DrawerMenu],
  ['CardMenu', CardMenu],
  ['BehindPageMenu', BehindPageMenu],
  ['a menu of your own', OwnMenu],
];

function openWith(menu: SiteMenuComponent) {
  render(
    <SiteShell
      header={
        <SiteHeader
          name="Acme"
          links={links}
          pathname="#guide"
          menu={menu}
          menuAction={<a href="#start">Get started</a>}
          account={<a href="#sign-in">Sign in</a>}
        />
      }
    >
      <main />
    </SiteShell>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
  return within(screen.getByRole('dialog', { name: 'Menu' }));
}

function expectClosed() {
  expect(screen.queryByRole('dialog')).toBeNull();
}

describe.each(menus)('%s', (_name, menu) => {
  it('should show every link, the button and the account links', () => {
    const dialog = openWith(menu);

    const nav = within(dialog.getByRole('navigation', { name: 'Menu' }));
    expect(nav.getAllByRole('link')).toHaveLength(links.length);
    expect(nav.getByRole('link', { name: /Guide/u })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(dialog.getByRole('link', { name: 'Get started' })).toBeInTheDocument();
    expect(dialog.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('should close with each close button', () => {
    const count = openWith(menu).getAllByRole('button', { name: 'Close menu' }).length;
    expect(count).toBeGreaterThan(0);

    for (let index = 0; index < count; index += 1) {
      fireEvent.click(screen.getAllByRole('button', { name: 'Close menu' })[index]!);
      expectClosed();
      fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    }
  });

  it.each(['Pricing', 'Get started', 'Sign in'])('should close after %s', (name) => {
    const dialog = openWith(menu);
    fireEvent.click(dialog.getByRole('link', { name: new RegExp(`${name}$`, 'u') }));

    expectClosed();
  });
});

describe('what a link brings', () => {
  it('should put links under their groups in DrawerMenu, in order', () => {
    const nav = openWith(DrawerMenu).getByRole('navigation', { name: 'Menu' });

    expect(nav).toHaveTextContent('ProductPricingExamplesHelpGuide');
  });

  it('should show the icon in SheetMenu', () => {
    const link = openWith(SheetMenu).getByRole('link', { name: 'Pricing' });

    expect(link.querySelector('[data-icon]')).not.toBeNull();
  });

  it('should draw what a menu of your own puts in a link', () => {
    expect(openWith(OwnMenu).getByRole('link', { name: '2. Guide' })).toBeInTheDocument();
  });
});
