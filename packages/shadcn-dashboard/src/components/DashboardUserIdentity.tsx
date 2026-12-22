import type { ReactNode } from 'react';
import type React from 'react';
import { Avatar, AvatarFallback } from '@pixpilot/shadcn';

import { getInitials } from '../utils/get-initials';

export interface DashboardUserIdentityProps {
  /** The signed-in user's display name. Its initials fill the avatar. */
  name?: string | null;
  /** Shown in place of `name` when the user has none. */
  fallbackName?: string;
  /** A muted line under the name, e.g. the user's role or email. */
  subtitle?: ReactNode;
  /** Renders a skeleton in place of the avatar and name. */
  isLoading?: boolean;
}

interface DashboardUserIdentityOwnProps extends DashboardUserIdentityProps {
  /** Leaves out the name and subtitle, for the collapsed sidebar. */
  avatarOnly?: boolean;
}

/**
 * Avatar, name and subtitle, shared by the static user block and the user menu.
 * Spans only, so it stays valid inside a `button`.
 */
export const DashboardUserIdentity: React.FC<DashboardUserIdentityOwnProps> = ({
  name,
  fallbackName = 'Your account',
  subtitle,
  isLoading = false,
  avatarOnly = false,
}) => {
  if (isLoading) {
    return (
      <span className="flex min-w-0 flex-1 items-center gap-3" aria-busy="true">
        <span className="bg-muted h-8 w-8 shrink-0 animate-pulse rounded-full" />
        {!avatarOnly && <span className="bg-muted h-3 w-28 animate-pulse rounded" />}
      </span>
    );
  }

  return (
    <span className="flex min-w-0 flex-1 items-center gap-3">
      <Avatar className="h-8 w-8 shrink-0" aria-hidden="true">
        <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
          {getInitials(name)}
        </AvatarFallback>
      </Avatar>

      {!avatarOnly && (
        <span className="min-w-0 flex-1">
          <span
            className="block truncate text-sm leading-tight font-medium"
            title={name ?? undefined}
          >
            {name ?? fallbackName}
          </span>
          {subtitle != null && (
            <span className="text-muted-foreground block truncate text-xs">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
};
