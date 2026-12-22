'use client';
import type { ButtonProps } from '@pixpilot/shadcn-ui';
import type React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@pixpilot/shadcn';
import { Button, cn, CollapsibleGroup } from '@pixpilot/shadcn-ui';

import { useState } from 'react';

import {
  SidebarCollapsedContext,
  useIsInCollapsedSidebar,
} from '../context/sidebar-collapsed-context';
import { isNavigationClick } from '../utils/is-navigation-click';
import { COLLAPSED_PANEL_OFFSET } from './collapsed-panel-offset';
import { SidebarTooltip } from './SidebarTooltip';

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

interface DashboardNavIconButtonProps extends ButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

/** An entry of the collapsed sidebar; without an icon it shows its first letter. */
const DashboardNavIconButton: React.FC<DashboardNavIconButtonProps> = ({
  icon,
  label,
  isActive,
  ...props
}) => (
  <Button
    type="button"
    {...props}
    variant="ghost"
    size="icon"
    aria-label={label}
    className={cn(
      '!rounded-md',
      isActive
        ? '!bg-primary/10 text-primary hover:text-primary'
        : 'text-muted-foreground hover:bg-muted aria-expanded:bg-muted',
    )}
  >
    {icon ?? <span aria-hidden="true">{label.trim().charAt(0).toUpperCase()}</span>}
  </Button>
);

interface DashboardNavFlyoutProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  children: React.ReactNode;
}

/**
 * Collapsed sidebar only: an icon that opens the entries behind it in a panel to
 * its right. It opens on click, so it also works with touch and the keyboard.
 */
const DashboardNavFlyout: React.FC<DashboardNavFlyoutProps> = ({
  icon,
  label,
  isActive,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <SidebarTooltip label={label} disabled={isOpen}>
        <PopoverTrigger asChild>
          <DashboardNavIconButton icon={icon} label={label} isActive={isActive} />
        </PopoverTrigger>
      </SidebarTooltip>

      <PopoverContent
        side="right"
        align="start"
        sideOffset={COLLAPSED_PANEL_OFFSET}
        collisionPadding={8}
        aria-label={label}
        className="flex max-h-(--radix-popover-content-available-height) w-56 flex-col gap-1 overflow-y-auto p-1"
        onClick={(event) => {
          if (isNavigationClick(event)) setIsOpen(false);
        }}
      >
        <div
          aria-hidden="true"
          className="text-muted-foreground truncate px-4 py-1.5 text-xs font-medium"
        >
          {label}
        </div>
        <SidebarCollapsedContext value={false}>{children}</SidebarCollapsedContext>
      </PopoverContent>
    </Popover>
  );
};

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
  const isCollapsed = useIsInCollapsedSidebar();
  const hasChildren = item.children != null && item.children.length > 0;

  if (isCollapsed && !hasChildren) {
    return (
      <SidebarTooltip label={item.label}>
        <DashboardNavIconButton
          icon={item.icon}
          label={item.label}
          isActive={isActive}
          aria-current={isActive ? 'page' : undefined}
          data-dashboard-nav-item=""
          onClick={() => onItemClick?.(item)}
        />
      </SidebarTooltip>
    );
  }

  if (isCollapsed) {
    // The panel lists the item's own page first: its icon no longer leads there.
    return (
      <DashboardNavFlyout icon={item.icon} label={item.label} isActive={isActive}>
        {[item, ...(item.children ?? [])].map((entry) => (
          <DashboardNavButton
            key={entry.href}
            item={entry}
            isActive={isItemActive(entry, pathname)}
            onItemClick={onItemClick}
          />
        ))}
      </DashboardNavFlyout>
    );
  }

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
  const isCollapsed = useIsInCollapsedSidebar();
  const hasActiveItem = group.items.some((item) => isItemActive(item, pathname));
  const [isOpen, setIsOpen] = useState(group.defaultOpen === true || hasActiveItem);
  const [hadActiveItem, setHadActiveItem] = useState(hasActiveItem);

  // Reveal the current page when navigation enters the group from elsewhere;
  // after that the user may still close it.
  if (hasActiveItem !== hadActiveItem) {
    setHadActiveItem(hasActiveItem);
    if (hasActiveItem) setIsOpen(true);
  }

  const items = group.items.map((item) => (
    <DashboardNavItem
      key={item.href}
      item={item}
      pathname={pathname}
      onItemClick={onItemClick}
    />
  ));

  if (isCollapsed) {
    return (
      <DashboardNavFlyout icon={group.icon} label={group.label} isActive={hasActiveItem}>
        {items}
      </DashboardNavFlyout>
    );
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
      {items}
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
  const isCollapsed = useIsInCollapsedSidebar();

  return (
    <div
      {...props}
      className={cn('flex flex-col gap-1', isCollapsed && 'items-center', className)}
    >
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
