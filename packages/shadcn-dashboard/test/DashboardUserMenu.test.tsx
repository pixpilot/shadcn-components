import { fireEvent, render, screen } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import {
  Dashboard,
  DashboardNavigationButtons,
  DashboardSidebar,
  DashboardUserMenu,
  DashboardUserMenuItem,
  DashboardUserMenuRow,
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

function openMenu() {
  fireEvent.click(screen.getByRole('button', { name: /Jane Doe/u }));
}

describe('dashboardUserMenu', () => {
  it('should show only the user until the name is clicked', () => {
    render(
      <DashboardUserMenu name="Jane Doe" subtitle="Admin">
        <DashboardUserMenuItem>API keys</DashboardUserMenuItem>
      </DashboardUserMenu>,
    );

    expect(screen.getByRole('button', { name: /Jane Doe.*Admin/u })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'API keys' })).toBeNull();

    openMenu();

    expect(screen.getByRole('button', { name: 'API keys' })).toBeInTheDocument();
  });

  it('should run an item and close', () => {
    const onClick = vi.fn();
    render(
      <DashboardUserMenu name="Jane Doe">
        <DashboardUserMenuItem onClick={onClick}>Log out</DashboardUserMenuItem>
      </DashboardUserMenu>,
    );

    openMenu();
    fireEvent.click(screen.getByRole('button', { name: 'Log out' }));

    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.queryByRole('button', { name: 'Log out' })).toBeNull();
  });

  it('should close after a navigation item placed inside it', () => {
    const onItemClick = vi.fn();
    render(
      <DashboardUserMenu name="Jane Doe">
        <DashboardNavigationButtons
          items={[{ href: '/admin', label: 'Admin', icon: null }]}
          pathname="/"
          onItemClick={onItemClick}
        />
      </DashboardUserMenu>,
    );

    openMenu();
    fireEvent.click(screen.getByRole('button', { name: 'Admin' }));

    expect(onItemClick).toHaveBeenCalledOnce();
    expect(screen.queryByRole('button', { name: 'Admin' })).toBeNull();
  });

  it('should stay open while a control in a row is used', () => {
    render(
      <DashboardUserMenu name="Jane Doe">
        <DashboardUserMenuRow label="Theme">
          <button type="button">Toggle theme</button>
        </DashboardUserMenuRow>
      </DashboardUserMenu>,
    );

    openMenu();
    fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));

    expect(screen.getByRole('button', { name: 'Toggle theme' })).toBeInTheDocument();
  });

  it('should stay usable while the user is loading', () => {
    render(
      <DashboardUserMenu isLoading>
        <DashboardUserMenuItem>Log out</DashboardUserMenuItem>
      </DashboardUserMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Your account' }));

    expect(screen.getByRole('button', { name: 'Log out' })).toBeInTheDocument();
  });

  it('should close the mobile sidebar when an item is chosen', () => {
    render(
      <Dashboard>
        <DashboardSidebar>
          <DashboardUserMenu name="Jane Doe">
            <DashboardUserMenuItem>API keys</DashboardUserMenuItem>
          </DashboardUserMenu>
        </DashboardSidebar>
      </Dashboard>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open dashboard menu' }));
    expect(screen.getByRole('dialog', { name: 'Dashboard' })).toBeInTheDocument();

    openMenu();
    fireEvent.click(screen.getByRole('button', { name: 'API keys' }));

    expect(screen.queryByRole('dialog', { name: 'Dashboard' })).toBeNull();
  });
});
