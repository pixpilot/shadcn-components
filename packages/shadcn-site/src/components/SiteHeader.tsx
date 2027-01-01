'use client';

import type { ReactNode } from 'react';
import type { SiteLink, SiteLinkComponent, SiteMenuComponent } from '../types';
import { cn } from '@pixpilot/shadcn';
import { Root, Trigger } from '@radix-ui/react-dialog';
import { useRef, useState } from 'react';
import { useMenuState } from '../hooks/use-menu-state';
import { HeaderBar } from './HeaderBar';
import { FullScreenMenu } from './menus/FullScreenMenu';
import { menuButtonClassName } from './menus/menu-class-names';
import { MenuButtonIcon } from './menus/MenuButtonIcon';
import { MenuClose } from './menus/MenuClose';
import { MenuDialog } from './menus/MenuDialog';
import { SiteHeaderLinks } from './SiteHeaderLinks';

/** Where every link fits on one line; below it they are in a menu. */
const wide = {
  only: 'max-[1159px]:hidden',
  never: 'min-[1160px]:hidden',
};

export interface SiteHeaderProps {
  logo?: ReactNode;
  name: ReactNode;
  /** Up to about eight short ones fit on one line. */
  links: readonly SiteLink[];
  /** The app's own last links: sign in, get started, dashboard. */
  account?: ReactNode;
  /** The address someone is on, to mark its link. */
  pathname?: string;
  /** Where the logo and name lead. */
  homeHref?: string;
  linkComponent?: SiteLinkComponent;
  /** How the menu looks: one of the package's (`GridMenu`, `SheetMenu`…) or your own. */
  menu?: SiteMenuComponent;
  /** The menu's button, such as "Get started", which has no room in a phone's header. */
  menuAction?: ReactNode;
  /** The row of links' name for screen readers. */
  navigationLabel?: string;
  /** The menu's and its button's name for screen readers. */
  menuLabel?: string;
  /** The close button's name for screen readers. */
  closeMenuLabel?: string;
}

/** The header of every public page. */
export function SiteHeader({
  logo,
  name,
  links,
  account,
  pathname,
  homeHref = '/',
  linkComponent = 'a',
  menu: Menu = FullScreenMenu,
  menuAction,
  navigationLabel = 'Main',
  menuLabel = 'Menu',
  closeMenuLabel = 'Close menu',
}: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useMenuState(pathname);
  const [site, setSite] = useState<HTMLElement | null>(null);

  const onOpenChange = (open: boolean) => {
    if (open) setSite(headerRef.current?.closest<HTMLElement>('[data-site]') ?? null);
    setIsOpen(open);
  };

  const barProps = { logo, name, homeHref, linkComponent, account };
  const linkProps = { links, linkComponent, pathname };

  return (
    <Root open={isOpen} onOpenChange={onOpenChange}>
      <header ref={headerRef} className="text-muted-foreground text-base">
        <HeaderBar
          {...barProps}
          button={
            <Trigger
              ref={buttonRef}
              aria-label={menuLabel}
              className={cn(menuButtonClassName, wide.never)}
            >
              <MenuButtonIcon />
            </Trigger>
          }
        >
          <nav aria-label={navigationLabel} className={cn('flex flex-1', wide.only)}>
            <SiteHeaderLinks {...linkProps} className="p-3" />
          </nav>
        </HeaderBar>
      </header>
      <MenuDialog
        label={menuLabel}
        container={site}
        buttonRef={buttonRef}
        onClose={() => setIsOpen(false)}
        className={wide.never}
      >
        <Menu
          {...linkProps}
          label={menuLabel}
          closeLabel={closeMenuLabel}
          bar={<HeaderBar {...barProps} button={<MenuClose label={closeMenuLabel} />} />}
          action={menuAction}
          account={account}
        />
      </MenuDialog>
    </Root>
  );
}
