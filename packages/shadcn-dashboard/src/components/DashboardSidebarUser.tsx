'use client';

import type { ReactNode } from 'react';
import type React from 'react';
import type { DashboardUserIdentityProps } from './DashboardUserIdentity';
import { cn } from '@pixpilot/shadcn-ui';

import { useIsInCollapsedSidebar } from '../context/sidebar-collapsed-context';
import { DashboardUserIdentity } from './DashboardUserIdentity';

export interface DashboardSidebarUserProps
  extends
    DashboardUserIdentityProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Controls in a row under the user, e.g. a theme toggle and log out. */
  children?: ReactNode;
}

/**
 * The account block at the foot of the sidebar, with its actions always shown.
 * To tuck them behind the name instead, use `DashboardUserMenu`.
 *
 * It only renders: the host supplies the user and the actions, since signing
 * out is app-specific.
 */
const DashboardSidebarUser: React.FC<DashboardSidebarUserProps> = ({
  name,
  fallbackName,
  subtitle,
  isLoading,
  children,
  className,
  ...props
}) => {
  const isCollapsed = useIsInCollapsedSidebar();

  return (
    <div
      {...props}
      className={cn('flex flex-col gap-3', className, isCollapsed && 'items-center')}
    >
      <div
        className="flex min-w-0 px-1"
        title={isCollapsed ? (name ?? fallbackName) : undefined}
      >
        <DashboardUserIdentity
          name={name}
          fallbackName={fallbackName}
          subtitle={subtitle}
          isLoading={isLoading}
          avatarOnly={isCollapsed}
        />
      </div>

      {children != null && (
        <div
          className={cn(
            'flex items-center justify-between gap-2 px-1',
            isCollapsed && 'flex-col px-0',
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
};

DashboardSidebarUser.displayName = 'DashboardSidebarUser';

export { DashboardSidebarUser };
