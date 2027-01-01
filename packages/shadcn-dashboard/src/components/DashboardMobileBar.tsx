'use client';

import type React from 'react';
import { use } from 'react';
import { createPortal } from 'react-dom';
import { MobileBarContext } from '../context/mobile-bar-context';

export interface DashboardMobileBarProps {
  children?: React.ReactNode;
}

/**
 * Puts a page's own content, such as its name and a switch, in the top bar of
 * small screens, in place of "Dashboard". Render it anywhere inside a
 * `Dashboard`; the title is back once it is gone or empty. Larger screens have
 * no such bar, so show the content in the page there.
 */
export const DashboardMobileBar: React.FC<DashboardMobileBarProps> = ({ children }) => {
  const bar = use(MobileBarContext);

  return bar === null ? null : createPortal(children, bar);
};
