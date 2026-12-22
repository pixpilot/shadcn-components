import type React from 'react';

/**
 * Whether a click landed on something that finishes with the surface it sits
 * in: a link, a nav item, or a user menu item. The last two are buttons that
 * route from `onClick`, so they carry a marker attribute; other controls, such
 * as a theme toggle, must leave the sidebar and the menu open.
 */
export function isNavigationClick(event: React.MouseEvent<HTMLElement>): boolean {
  return (
    event.target instanceof Element &&
    event.target.closest('a[href], [data-dashboard-nav-item]') !== null
  );
}
