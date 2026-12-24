import type { SiteLink, SiteLinkComponentProps } from '../src';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteHeader } from '../src';

const links: SiteLink[] = [
  { href: '#pricing', label: 'Pricing' },
  { href: '#guide', label: 'Guide' },
];

function openMenu() {
  fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
  return screen.getByRole('navigation', { name: 'Menu' });
}

describe('siteHeader', () => {
  it('should mark only the link of the current page', () => {
    render(<SiteHeader name="Acme" links={links} pathname="#guide" />);
    const row = within(screen.getByRole('navigation', { name: 'Main' }));

    expect(row.getByRole('link', { name: 'Guide' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(row.getByRole('link', { name: 'Pricing' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('should open the menu and close it with the same button', () => {
    render(<SiteHeader name="Acme" links={links} />);
    const button = screen.getByRole('button', { name: 'Menu' });
    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();

    expect(openMenu()).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(button);
    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('should close the menu with Escape and move focus from its link to the button', () => {
    render(<SiteHeader name="Acme" links={links} />);
    within(openMenu()).getByRole('link', { name: 'Guide' }).focus();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus();
  });

  it('should close the menu after a choice', () => {
    render(<SiteHeader name="Acme" links={links} />);

    fireEvent.click(within(openMenu()).getByRole('link', { name: 'Pricing' }));

    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();
  });

  it('should draw the logo link, the row and the menu with linkComponent', () => {
    function RouterLink({ children, ...props }: SiteLinkComponentProps) {
      return (
        <a data-router {...props}>
          {children}
        </a>
      );
    }
    render(
      <SiteHeader name="Acme" homeHref="/en" links={links} linkComponent={RouterLink} />,
    );
    openMenu();

    const drawn = screen.getAllByRole('link');
    expect(drawn).toHaveLength(1 + links.length * 2);
    drawn.forEach((link) => expect(link).toHaveAttribute('data-router'));
    expect(screen.getByRole('link', { name: 'Acme' })).toHaveAttribute('href', '/en');
  });

  it('should show the account slot and take other screen reader names', () => {
    render(
      <SiteHeader
        name="Acme"
        links={links}
        account={<a href="/login">Sign in</a>}
        navigationLabel="Haupt"
        menuLabel="Menü"
      />,
    );

    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Haupt' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Menü' })).toBeInTheDocument();
  });
});
