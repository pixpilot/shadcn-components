'use client';

import type React from 'react';
import type { ReactNode } from 'react';
import type { DashboardUserIdentityProps } from './DashboardUserIdentity';
import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Separator,
} from '@pixpilot/shadcn';
import { cn } from '@pixpilot/shadcn-ui';
import { ChevronsUpDown } from 'lucide-react';
import { useState } from 'react';

import {
  SidebarCollapsedContext,
  useIsInCollapsedSidebar,
} from '../context/sidebar-collapsed-context';
import { isNavigationClick } from '../utils/is-navigation-click';
import { COLLAPSED_PANEL_OFFSET } from './collapsed-panel-offset';
import { DashboardUserIdentity } from './DashboardUserIdentity';
import { SidebarTooltip } from './SidebarTooltip';

export interface DashboardUserMenuProps
  extends
    DashboardUserIdentityProps,
    Omit<React.ComponentProps<typeof Button>, 'children' | 'name' | 'asChild'> {
  /**
   * What the menu holds: `DashboardUserMenuItem`, `DashboardUserMenuRow`,
   * `DashboardUserMenuSeparator`, `DashboardNavigationButtons` or anything else.
   */
  children?: ReactNode;
  /** Class name for the pop-up panel; `className` goes to the name button. */
  contentClassName?: string;
}

/**
 * The user's name at the foot of the sidebar, as a button that opens a panel
 * above it holding the account items. In the collapsed sidebar only the avatar
 * shows, and the panel opens to its right. Items and links close the panel; other
 * controls, such as a theme toggle, leave it open.
 *
 * A popover rather than a dropdown menu: a `menu` role allows only menu items,
 * so a switch inside one could not be reached with the keyboard.
 */
export const DashboardUserMenu: React.FC<DashboardUserMenuProps> = ({
  name,
  fallbackName = 'Your account',
  subtitle,
  isLoading = false,
  children,
  className,
  contentClassName,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const isCollapsed = useIsInCollapsedSidebar();
  const displayName = isLoading ? fallbackName : (name ?? fallbackName);

  return (
    // Modal so the panel can scroll while the mobile sheet locks scrolling.
    <Popover open={isOpen} onOpenChange={setIsOpen} modal>
      <SidebarTooltip label={displayName} disabled={!isCollapsed || isOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            aria-label={isLoading || isCollapsed ? displayName : undefined}
            {...props}
            className={cn(
              'h-auto w-full justify-between gap-2 px-2 py-1 text-left font-normal',
              isOpen && 'bg-accent',
              className,
              isCollapsed && 'w-auto self-center p-1',
            )}
          >
            <DashboardUserIdentity
              name={name}
              fallbackName={fallbackName}
              subtitle={subtitle}
              isLoading={isLoading}
              avatarOnly={isCollapsed}
            />
            {!isCollapsed && (
              <ChevronsUpDown className="text-muted-foreground" aria-hidden="true" />
            )}
          </Button>
        </PopoverTrigger>
      </SidebarTooltip>

      <PopoverContent
        side={isCollapsed ? 'right' : 'top'}
        align={isCollapsed ? 'end' : 'start'}
        sideOffset={isCollapsed ? COLLAPSED_PANEL_OFFSET : undefined}
        collisionPadding={8}
        aria-label="Account menu"
        className={cn(
          'flex max-h-(--radix-popover-content-available-height) w-(--radix-popover-trigger-width) min-w-56 flex-col gap-1 overflow-y-auto p-1',
          contentClassName,
        )}
        onClick={(event) => {
          if (isNavigationClick(event)) setIsOpen(false);
        }}
      >
        <SidebarCollapsedContext value={false}>{children}</SidebarCollapsedContext>
      </PopoverContent>
    </Popover>
  );
};

DashboardUserMenu.displayName = 'DashboardUserMenu';

export interface DashboardUserMenuItemProps extends Omit<
  React.ComponentProps<typeof Button>,
  'variant' | 'size'
> {
  variant?: 'default' | 'destructive';
}

/**
 * One action in the user menu; put an icon and a label in `children`. Choosing
 * it closes the menu, and the sidebar sheet on mobile. Use `asChild` to render
 * the host's own link.
 */
export const DashboardUserMenuItem: React.FC<DashboardUserMenuItemProps> = ({
  variant = 'default',
  className,
  ...props
}) => (
  <Button
    type={props.asChild === true ? undefined : 'button'}
    {...props}
    variant="ghost"
    data-dashboard-nav-item=""
    className={cn(
      'w-full justify-start',
      variant === 'destructive'
        ? 'text-destructive hover:bg-destructive/10 hover:text-destructive dark:hover:bg-destructive/20'
        : 'text-muted-foreground',
      className,
    )}
  />
);

DashboardUserMenuItem.displayName = 'DashboardUserMenuItem';

export interface DashboardUserMenuRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Text on the left, e.g. "Theme". */
  label?: ReactNode;
}

/** A labelled control, e.g. a theme toggle. Using it leaves the menu open. */
export const DashboardUserMenuRow: React.FC<DashboardUserMenuRowProps> = ({
  label,
  className,
  children,
  ...props
}) => (
  <div
    {...props}
    className={cn(
      'text-muted-foreground flex min-h-9 items-center justify-between gap-2 px-4 py-1 text-sm font-medium',
      className,
    )}
  >
    {label != null && <span>{label}</span>}
    {children}
  </div>
);

DashboardUserMenuRow.displayName = 'DashboardUserMenuRow';

/** A line between groups of items; `bg-border` hardly shows on a dark popover. */
export const DashboardUserMenuSeparator: React.FC<
  React.ComponentProps<typeof Separator>
> = ({ className, ...props }) => (
  <Separator {...props} className={cn('bg-foreground/10 -mx-1 w-auto!', className)} />
);

DashboardUserMenuSeparator.displayName = 'DashboardUserMenuSeparator';
