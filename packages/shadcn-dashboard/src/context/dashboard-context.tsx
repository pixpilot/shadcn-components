'use client';

import type React from 'react';
import {
  createContext,
  use,
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';

import { readSidebarCollapsed, saveSidebarCollapsed } from '../utils/sidebar-storage';

export interface DashboardProps {
  children: React.ReactNode;
  logo?: React.ReactNode;
  /**
   * Whether the desktop sidebar is shrunk to its icons. Set it together with
   * `onSidebarCollapsedChange` to control the state; it is then not saved in
   * the browser.
   */
  isSidebarCollapsed?: boolean;
  /** The state until the user first collapses or expands the sidebar. */
  defaultSidebarCollapsed?: boolean;
  onSidebarCollapsedChange?: (isCollapsed: boolean) => void;
  /**
   * The `localStorage` key that remembers the user's choice. Set it when one
   * site has several dashboards that should not share it.
   */
  sidebarStorageKey?: string;
}
interface DashboardContextValue extends Pick<DashboardProps, 'logo'> {
  isSidebarOpen: boolean;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (isCollapsed: boolean) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

export const DashboardProvider: React.FC<DashboardProps> = ({
  children,
  logo,
  isSidebarCollapsed: controlledCollapsed,
  defaultSidebarCollapsed = false,
  onSidebarCollapsedChange,
  sidebarStorageKey = 'dashboard-sidebar-collapsed',
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState(
    defaultSidebarCollapsed,
  );
  const isControlled = controlledCollapsed !== undefined;
  const isSidebarCollapsed = controlledCollapsed ?? uncontrolledCollapsed;

  // Read after mounting, not in the initial state: the server cannot know the
  // saved choice, so its markup would not match. A layout effect runs before
  // the browser paints, so client-rendered pages do not flicker.
  useLayoutEffect(() => {
    if (isControlled) return;
    const saved = readSidebarCollapsed(sidebarStorageKey);
    if (saved !== null) setUncontrolledCollapsed(saved);
  }, [isControlled, sidebarStorageKey]);

  const setIsSidebarCollapsed = useCallback(
    (isCollapsed: boolean) => {
      setUncontrolledCollapsed(isCollapsed);
      if (!isControlled) saveSidebarCollapsed(sidebarStorageKey, isCollapsed);
      onSidebarCollapsedChange?.(isCollapsed);
    },
    [isControlled, onSidebarCollapsedChange, sidebarStorageKey],
  );

  const value = useMemo(
    () => ({
      isSidebarOpen,
      setIsSidebarOpen,
      isSidebarCollapsed,
      setIsSidebarCollapsed,
      logo,
    }),
    [isSidebarOpen, isSidebarCollapsed, setIsSidebarCollapsed, logo],
  );

  return <DashboardContext value={value}>{children}</DashboardContext>;
};

export function useDashboard(): DashboardContextValue {
  const context = use(DashboardContext);

  if (!context) {
    throw new Error('useDashboard must be used inside DashboardProvider');
  }

  return context;
}
