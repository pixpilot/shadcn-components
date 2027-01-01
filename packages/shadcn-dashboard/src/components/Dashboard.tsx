'use client';

import type React from 'react';
import type { DashboardProps } from '../context/dashboard-context';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@pixpilot/shadcn';
import { Button, cn } from '@pixpilot/shadcn-ui';
import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useState } from 'react';

import { DashboardProvider, useDashboard } from '../context/dashboard-context';
import { MobileBarContext } from '../context/mobile-bar-context';
import {
  SidebarCollapsedContext,
  useIsInCollapsedSidebar,
} from '../context/sidebar-collapsed-context';
import { isNavigationClick } from '../utils/is-navigation-click';
import { SidebarTooltip } from './SidebarTooltip';

const DashboardLayout: React.FC<React.HTMLAttributes<HTMLDivElement>> = (props) => {
  const { children, ...rest } = props;
  const { setIsSidebarOpen } = useDashboard();
  const [mobileBar, setMobileBar] = useState<HTMLElement | null>(null);

  return (
    <div
      {...rest}
      className={cn(
        'bg-background text-foreground h-dvh w-full max-w-full overflow-hidden antialiased transition-colors',
        props.className,
      )}
    >
      <div className="bg-background text-foreground h-full">
        <div className="flex h-full min-w-0 flex-col">
          <div className="border-border flex h-14 shrink-0 items-center border-b px-3 md:hidden">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open dashboard menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            {/* A page fills it with `DashboardMobileBar`; empty, the title shows. */}
            <div
              ref={setMobileBar}
              className="peer ml-2 flex min-w-0 flex-1 items-center gap-3 empty:hidden"
            />
            <span className="ml-2 hidden text-sm font-semibold peer-empty:inline">
              Dashboard
            </span>
          </div>
          <MobileBarContext value={mobileBar}>
            <div className="flex min-h-0 min-w-0 flex-1">{children}</div>
          </MobileBarContext>
        </div>
      </div>
    </div>
  );
};

export const Dashboard: React.FC<
  React.HTMLAttributes<HTMLDivElement> & DashboardProps
> = ({
  logo,
  isSidebarCollapsed,
  defaultSidebarCollapsed,
  onSidebarCollapsedChange,
  sidebarStorageKey,
  ...props
}) => {
  return (
    <DashboardProvider
      logo={logo}
      isSidebarCollapsed={isSidebarCollapsed}
      defaultSidebarCollapsed={defaultSidebarCollapsed}
      onSidebarCollapsedChange={onSidebarCollapsedChange}
      sidebarStorageKey={sidebarStorageKey}
    >
      <DashboardLayout {...props} />
    </DashboardProvider>
  );
};

/** Shrinks the desktop sidebar to its icons and back. */
const SidebarCollapseButton: React.FC<{ className?: string }> = ({ className }) => {
  const { isSidebarCollapsed, setIsSidebarCollapsed } = useDashboard();
  const label = isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';

  return (
    <SidebarTooltip label={label}>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={label}
        className={cn('text-muted-foreground', className)}
        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      >
        {isSidebarCollapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
      </Button>
    </SidebarTooltip>
  );
};

export const DashboardSidebar: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  ...props
}) => {
  const { isSidebarOpen, setIsSidebarOpen, isSidebarCollapsed, logo } = useDashboard();

  /**
   * Dismisses the mobile sidebar once the click that navigates away has been
   * made — otherwise the sheet stays open over the page it just moved to.
   *
   * Only links, nav items and user menu items count, see
   * {@link isNavigationClick}. The user menu's panel is portaled out of the
   * sheet, but React still bubbles its clicks to here.
   *
   * Bound on the bubble phase, and it must stay there. Closing during capture
   * tears the sheet down before the click has reached the nav item it started
   * on, so the item's own handler — the one that routes — never runs, and the
   * menu closes without going anywhere.
   */
  const closeSidebarAfterNavigation = (event: React.MouseEvent<HTMLDivElement>) => {
    if (isNavigationClick(event)) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <>
      <aside
        {...props}
        className={cn(
          'border-border bg-card hidden h-full w-64 shrink-0 flex-col overflow-x-hidden overflow-y-auto border-r p-4 pb-2 transition-[width] duration-200 motion-reduce:transition-none md:flex',
          props.className,
          // Last, so a custom width applies to the expanded sidebar only.
          isSidebarCollapsed && 'w-16 px-2',
        )}
      >
        <div
          className={cn(
            'mb-4 flex shrink-0 items-center gap-2',
            isSidebarCollapsed ? 'flex-col' : 'ml-3',
          )}
        >
          {logo != null && logo}
          {!isSidebarCollapsed && (
            <div className="min-w-0 truncate text-lg font-semibold">Dashboard</div>
          )}
          <SidebarCollapseButton className={isSidebarCollapsed ? undefined : 'ml-auto'} />
        </div>
        <SidebarCollapsedContext value={isSidebarCollapsed}>
          {children}
        </SidebarCollapsedContext>
      </aside>

      <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <SheetContent
          side="left"
          className="w-72 max-w-[85vw] p-0 md:hidden"
          onClick={closeSidebarAfterNavigation}
        >
          <SheetHeader className="border-border border-b px-4 py-4">
            <SheetTitle>Dashboard</SheetTitle>
          </SheetHeader>
          <div className="-mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto p-4 pb-2">
            {children}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

/**
 * Renders at the top of the sidebar, below its title. It fills the space left
 * by {@link DashboardSidebarBottom} and scrolls on its own when its items do not
 * fit. The minimum height keeps it usable when the bottom section is tall; the
 * whole sidebar scrolls then.
 */
export const DashboardSidebarTop: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  ...props
}) => {
  const isCollapsed = useIsInCollapsedSidebar();

  return (
    <div
      {...props}
      className={cn(
        // Negative margins put the scrollbar 2px from the sidebar's edge, in its
        // padding, and leave room for focus rings, which scrolling clips.
        '-mt-1 -mr-3.5 -ml-2 flex min-h-32 flex-1 flex-col gap-2 overflow-x-hidden overflow-y-auto py-1 pr-1 pl-2 [scrollbar-gutter:stable] [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]',
        // No room for a scrollbar beside the icons; it still scrolls.
        isCollapsed && 'mx-0 px-1 [scrollbar-gutter:auto] [scrollbar-width:none]',
        props.className,
      )}
    >
      {children}
    </div>
  );
};

/**
 * Renders at the bottom of the sidebar, under a divider, and stays in view
 * while the top section scrolls. Keep it short, e.g. a `DashboardUserMenu`.
 */
export const DashboardSidebarBottom: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  ...props
}) => {
  return (
    <div
      {...props}
      className={cn(
        'border-border mt-auto flex shrink-0 flex-col gap-2 border-t pt-2',
        props.className,
      )}
    >
      {children}
    </div>
  );
};

export const DashboardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  ...props
}) => {
  return (
    <header
      {...props}
      className={cn(
        'border-border flex h-16 min-w-0 shrink-0 items-center justify-between gap-3 border-b px-3 sm:px-6',
        props.className,
      )}
    >
      <div className="ml-auto flex min-w-0 items-center justify-end gap-3">
        {children}
      </div>
    </header>
  );
};

export const DashboardContent: React.FC<React.HTMLAttributes<HTMLElement>> = (props) => {
  const { children, ...rest } = props;

  return (
    <div
      {...rest}
      className={cn('flex min-h-0 min-w-0 flex-1 flex-col', props.className)}
    >
      {children}
    </div>
  );
};

export const DashboardMain: React.FC<React.HTMLAttributes<HTMLElement>> = (props) => {
  const { children, ...rest } = props;

  return (
    <main
      {...rest}
      className={cn(
        '@container relative flex min-h-0 w-full min-w-0 flex-1 justify-start overflow-auto p-4 sm:p-6',
        props.className,
      )}
    >
      <div className="w-full">{children}</div>
    </main>
  );
};
