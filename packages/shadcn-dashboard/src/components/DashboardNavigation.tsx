'use client';
import type React from 'react';
import { Button, cn, CollapsibleGroup } from '@pixpilot/shadcn-ui';

import { useState } from 'react';

export interface DashboardItem {
  href: string;
  label: string;
  /** A muted second line, e.g. what kind of thing the item is. */
  description?: string;
  location?: 'top' | 'bottom';
  icon: React.ReactNode;
  /**
   * Active only on `href` itself, not on the routes beneath it. Set it on a
   * root item (e.g. `/dashboard`) whose path prefixes every other item, or it
   * would stay highlighted on every page.
   */
  exact?: boolean;
  /**
   * Sections nested under this item, revealed only while the item itself is
   * the active one — so a multi-screen area can be moved between without
   * going back out to its landing page first.
   */
  children?: DashboardItem[];
}

/** A named group of items that opens and closes on click and has no page itself. */
export interface DashboardItemGroup {
  /** Must be unique among the groups in one list. */
  label: string;
  icon?: React.ReactNode;
  location?: DashboardItem['location'];
  items: DashboardItem[];
  /** Starts open. A group holding the current page opens regardless. */
  defaultOpen?: boolean;
}

export interface DashboardNavProps extends React.HTMLAttributes<HTMLDivElement> {
  location?: DashboardItem['location'];
  items: (DashboardItem | DashboardItemGroup)[];
  pathname: string;
  onItemClick?: (item: DashboardItem) => void;
}

function isItemActive(item: DashboardItem, pathname: string): boolean {
  return item.exact === true ? pathname === item.href : pathname.startsWith(item.href);
}

interface DashboardNavButtonProps {
  item: DashboardItem;
  isActive: boolean;
  nested?: boolean;
  onItemClick?: (item: DashboardItem) => void;
}

const DashboardNavButton: React.FC<DashboardNavButtonProps> = ({
  isActive,
  item,
  nested = false,
  onItemClick,
}) => (
  <Button
    onClick={() => onItemClick?.(item)}
    variant={isActive ? 'outline' : 'ghost'}
    size={nested ? 'sm' : 'default'}
    aria-current={isActive ? 'page' : undefined}
    /*
     * Marks this as a thing that navigates away. These are buttons rather than
     * links (the host routes in `onItemClick`), so the mobile sidebar has no
     * other way to tell them apart from the controls that share it — a theme
     * toggle, a log-out button — which must not dismiss it.
     */
    data-dashboard-nav-item=""
    className={cn('justify-start !rounded-md border-none', {
      '!bg-primary/10 text-primary': isActive,
      'text-muted-foreground hover:bg-muted': !isActive,
      'h-auto py-1.5': item.description != null,
    })}
  >
    {item.icon != null && <span className="mr-1">{item.icon}</span>}
    {item.description == null ? (
      item.label
    ) : (
      <span className="flex min-w-0 flex-col text-left">
        <span className="truncate">{item.label}</span>
        <span className="text-muted-foreground truncate text-xs font-normal">
          {item.description}
        </span>
      </span>
    )}
  </Button>
);

interface DashboardNavItemProps {
  item: DashboardItem;
  pathname: string;
  onItemClick?: (item: DashboardItem) => void;
}

/** An item and, while it is active, the items nested under it. */
const DashboardNavItem: React.FC<DashboardNavItemProps> = ({
  item,
  pathname,
  onItemClick,
}) => {
  const isActive = isItemActive(item, pathname);
  const children = isActive ? item.children : undefined;

  return (
    <>
      <DashboardNavButton item={item} isActive={isActive} onItemClick={onItemClick} />

      {children != null && children.length > 0 && (
        <div className="border-border ml-4 flex flex-col gap-1 border-l pl-2">
          {children.map((child) => (
            <DashboardNavButton
              key={child.href}
              item={child}
              nested
              isActive={isItemActive(child, pathname)}
              onItemClick={onItemClick}
            />
          ))}
        </div>
      )}
    </>
  );
};

interface DashboardNavGroupProps {
  group: DashboardItemGroup;
  pathname: string;
  onItemClick?: (item: DashboardItem) => void;
}

const DashboardNavGroup: React.FC<DashboardNavGroupProps> = ({
  group,
  pathname,
  onItemClick,
}) => {
  const hasActiveItem = group.items.some((item) => isItemActive(item, pathname));
  const [isOpen, setIsOpen] = useState(group.defaultOpen === true || hasActiveItem);
  const [hadActiveItem, setHadActiveItem] = useState(hasActiveItem);

  // Reveal the current page when navigation enters the group from elsewhere;
  // after that the user may still close it.
  if (hasActiveItem !== hadActiveItem) {
    setHadActiveItem(hasActiveItem);
    if (hasActiveItem) setIsOpen(true);
  }

  return (
    <CollapsibleGroup
      label={group.label}
      icon={group.icon}
      open={isOpen}
      onOpenChange={setIsOpen}
      triggerClassName={cn(
        'hover:bg-muted !rounded-md',
        // Closed, the group stands in for the active item it hides.
        hasActiveItem && !isOpen && 'text-primary',
      )}
    >
      {group.items.map((item) => (
        <DashboardNavItem
          key={item.href}
          item={item}
          pathname={pathname}
          onItemClick={onItemClick}
        />
      ))}
    </CollapsibleGroup>
  );
};

export const DashboardNavigationButtons: React.FC<DashboardNavProps> = ({
  items,
  pathname,
  location,
  onItemClick,
  className,
  ...props
}) => {
  return (
    <div {...props} className={cn('flex flex-col gap-1', className)}>
      {items.map((item) => {
        if (item.location !== location) return null;

        return 'items' in item ? (
          <DashboardNavGroup
            key={`group:${item.label}`}
            group={item}
            pathname={pathname}
            onItemClick={onItemClick}
          />
        ) : (
          <DashboardNavItem
            key={item.href}
            item={item}
            pathname={pathname}
            onItemClick={onItemClick}
          />
        );
      })}
    </div>
  );
};
