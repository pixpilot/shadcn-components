import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Dashboard, DashboardMain, DashboardMobileBar } from '../src';

function renderPage(page: React.ReactNode) {
  return (
    <Dashboard>
      <DashboardMain>{page}</DashboardMain>
    </Dashboard>
  );
}

/** The bar holds the menu button. */
function bar(): HTMLElement {
  return screen.getByRole('button', { name: 'Open dashboard menu' }).parentElement!;
}

describe('dashboardMobileBar', () => {
  it('should put the page’s content in the bar, and take it out with the page', () => {
    const { rerender } = render(
      renderPage(
        <DashboardMobileBar>
          <p>My video</p>
        </DashboardMobileBar>,
      ),
    );
    expect(bar().contains(screen.getByText('My video'))).toBe(true);
    expect(screen.getByRole('main').textContent).toBe('');

    rerender(renderPage(<p>Another page</p>));

    expect(screen.queryByText('My video')).toBeNull();
    // The title shows only beside an empty place.
    expect(bar().querySelector('.peer')!.childNodes).toHaveLength(0);
    expect(screen.getByText('Dashboard').className).toContain('peer-empty:inline');
  });

  it('should render nothing outside a Dashboard', () => {
    render(
      <DashboardMobileBar>
        <p>My video</p>
      </DashboardMobileBar>,
    );

    expect(screen.queryByText('My video')).toBeNull();
  });
});
