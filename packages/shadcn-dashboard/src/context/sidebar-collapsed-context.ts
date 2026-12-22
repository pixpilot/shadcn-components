'use client';

import { createContext, use } from 'react';

/**
 * True only for what renders inside the narrow desktop sidebar. The mobile sheet
 * and the pop-ups opened from the sidebar have room for labels, so they stay false.
 */
export const SidebarCollapsedContext = createContext(false);

/**
 * Whether the calling component sits in the collapsed, icons-only sidebar and
 * has to fit it. For custom sidebar content; to read or change the sidebar's
 * state from anywhere, use `useDashboard`.
 */
export function useIsInCollapsedSidebar(): boolean {
  return use(SidebarCollapsedContext);
}
