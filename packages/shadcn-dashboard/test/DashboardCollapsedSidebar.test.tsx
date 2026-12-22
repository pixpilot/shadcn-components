import type { DashboardNavProps, DashboardProps } from '../src';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  Dashboard,
  DashboardNavigationButtons,
  DashboardSidebar,
  DashboardUserMenu,
  DashboardUserMenuItem,
} from '../src';

beforeAll(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {
        // no-op
      }

      unobserve() {
        // no-op
      }

      disconnect() {
        // no-op
      }
    },
  );
});

const storage = new Map<string, string>();

// Newer Node versions define their own, empty `localStorage` over jsdom's.
beforeEach(() => {
  storage.clear();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
});

const items: DashboardNavProps['items'] = [
  { href: '/home', label: 'Home', icon: <svg /> },
  {
    label: 'Recents',
    items: [{ href: '/shop', label: 'Shop', icon: null }],
  },
  {
    href: '/settings',
    label: 'Settings',
    icon: <svg />,
    children: [{ href: '/settings/team', label: 'Team', icon: null }],
  },
];

function renderDashboard(
  props: Omit<DashboardProps, 'children'> = {},
  onItemClick = vi.fn(),
) {
  render(
    <Dashboard {...props}>
      <DashboardSidebar>
        <DashboardNavigationButtons
          items={items}
          pathname="/home"
          onItemClick={onItemClick}
        />
        <DashboardUserMenu name="Jane Doe">
          <DashboardUserMenuItem>Log out</DashboardUserMenuItem>
        </DashboardUserMenu>
      </DashboardSidebar>
    </Dashboard>,
  );
  return onItemClick;
}

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('collapsed sidebar', () => {
  it('should hide the labels and bring them back', () => {
    renderDashboard();
    expect(screen.getByText('Home')).toBeInTheDocument();

    click('Collapse sidebar');
    expect(screen.queryByText('Home')).toBeNull();
    expect(screen.queryByText('Jane Doe')).toBeNull();
    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page',
    );

    click('Expand sidebar');
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('should navigate from an item without nested pages', () => {
    const onItemClick = renderDashboard({ defaultSidebarCollapsed: true });
    click('Home');
    expect(onItemClick).toHaveBeenCalledWith(expect.objectContaining({ href: '/home' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('should open a group in a panel that closes after a choice', () => {
    const onItemClick = renderDashboard({ defaultSidebarCollapsed: true });
    click('Recents');
    expect(onItemClick).not.toHaveBeenCalled();

    const panel = screen.getByRole('dialog', { name: 'Recents' });
    fireEvent.click(within(panel).getByText('Shop'));
    expect(onItemClick).toHaveBeenCalledWith(expect.objectContaining({ href: '/shop' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('should list an item with nested pages together with them', () => {
    const onItemClick = renderDashboard({ defaultSidebarCollapsed: true });
    click('Settings');
    const panel = screen.getByRole('dialog', { name: 'Settings' });
    expect(within(panel).getByRole('button', { name: 'Team' })).toBeInTheDocument();

    fireEvent.click(within(panel).getByRole('button', { name: 'Settings' }));
    expect(onItemClick).toHaveBeenCalledWith(
      expect.objectContaining({ href: '/settings' }),
    );
  });

  it('should show the label of a hovered icon', async () => {
    renderDashboard({ defaultSidebarCollapsed: true });
    fireEvent.pointerMove(screen.getByRole('button', { name: 'Home' }));
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Home');
  });

  it('should keep the labels in the mobile sheet', () => {
    renderDashboard({ defaultSidebarCollapsed: true });
    click('Open dashboard menu');
    const sheet = screen.getByRole('dialog', { name: 'Dashboard' });
    expect(within(sheet).getByText('Home')).toBeInTheDocument();
    expect(within(sheet).getByText('Jane Doe')).toBeInTheDocument();
  });

  it('should remember the choice for the next visit', () => {
    renderDashboard({ defaultSidebarCollapsed: true });
    click('Expand sidebar');
    cleanup();

    renderDashboard({ defaultSidebarCollapsed: true });
    expect(screen.getByRole('button', { name: 'Collapse sidebar' })).toBeInTheDocument();
    click('Collapse sidebar');
    cleanup();

    renderDashboard();
    expect(screen.getByRole('button', { name: 'Expand sidebar' })).toBeInTheDocument();
    cleanup();

    renderDashboard({ sidebarStorageKey: 'another-dashboard' });
    expect(screen.getByRole('button', { name: 'Collapse sidebar' })).toBeInTheDocument();
  });

  it('should keep the logo visible', () => {
    renderDashboard({ defaultSidebarCollapsed: true, logo: <span>Logo</span> });
    expect(screen.getByText('Logo')).toBeInTheDocument();
  });

  it('should leave the state to the host when controlled', () => {
    const onSidebarCollapsedChange = vi.fn();
    renderDashboard({ isSidebarCollapsed: false, onSidebarCollapsedChange });
    click('Collapse sidebar');
    expect(onSidebarCollapsedChange).toHaveBeenCalledWith(true);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(storage.size).toBe(0);
  });
});
