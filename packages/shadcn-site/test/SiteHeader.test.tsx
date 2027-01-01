import type { SiteLink, SiteLinkComponentProps } from '../src';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SiteHeader, SiteShell } from '../src';

const links: SiteLink[] = [
  { href: '#pricing', label: 'Pricing' },
  { href: '#guide', label: 'Guide' },
];

const FOCUS_MOVES_WITHIN = 50;

function openMenu() {
  fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
  return screen.getByRole('navigation', { name: 'Menu' });
}

afterEach(() => vi.unstubAllGlobals());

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

  it('should open the menu and close it with its close button', async () => {
    render(<SiteHeader name="Acme" links={links} />);
    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();

    expect(openMenu()).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));

    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus(),
    );
  });

  it('should close the menu with Escape and move focus from its link to the button', async () => {
    render(<SiteHeader name="Acme" links={links} />);
    within(openMenu()).getByRole('link', { name: 'Guide' }).focus();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus(),
    );
  });

  it('should close the menu after a choice', async () => {
    render(<SiteHeader name="Acme" links={links} />);

    fireEvent.click(within(openMenu()).getByRole('link', { name: 'Pricing' }));

    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();
    // Focus moves a moment after the menu closes.
    await new Promise((resolve) => {
      setTimeout(resolve, FOCUS_MOVES_WITHIN);
    });
    // Focus on the button would scroll back up from the part just chosen.
    expect(screen.getByRole('button', { name: 'Menu' })).not.toHaveFocus();
  });

  it('should close the menu on another page', () => {
    const { rerender } = render(<SiteHeader name="Acme" links={links} pathname="/" />);
    openMenu();

    rerender(<SiteHeader name="Acme" links={links} pathname="/guide" />);

    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();
  });

  it('should close the menu when the window gets wide enough for the row', () => {
    render(<SiteHeader name="Acme" links={links} />);
    openMenu();

    vi.stubGlobal('innerWidth', 1159);
    fireEvent(window, new Event('resize'));
    expect(screen.getByRole('navigation', { name: 'Menu' })).toBeInTheDocument();

    vi.stubGlobal('innerWidth', 1160);
    fireEvent(window, new Event('resize'));
    expect(screen.queryByRole('navigation', { name: 'Menu' })).toBeNull();
  });

  it('should open the menu inside the page, whose colours it takes', () => {
    render(
      <SiteShell header={<SiteHeader name="Acme" links={links} />}>
        <main />
      </SiteShell>,
    );

    expect(openMenu().closest('[data-site]')).not.toBeNull();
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

    // With the page behind the open menu, which is hidden from screen readers.
    const drawn = screen.getAllByRole('link', { hidden: true });
    expect(drawn).toHaveLength((1 + links.length) * 2);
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
