'use client';

import type { ReactNode } from 'react';
import type { SiteLink, SiteLinkComponent } from '../types';
import { cn } from '@pixpilot/shadcn';
import { useEffect, useId, useRef, useState } from 'react';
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
  /** The row of links' name for screen readers. */
  navigationLabel?: string;
  /** The menu's and its button's name for screen readers. */
  menuLabel?: string;
}

/** The header of every public page. */
export function SiteHeader({
  logo,
  name,
  links,
  account,
  pathname,
  homeHref = '/',
  linkComponent: Link = 'a',
  navigationLabel = 'Main',
  menuLabel = 'Menu',
}: SiteHeaderProps) {
  const menuId = useId();
  const menuRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // The link someone is on disappears; the keyboard goes on from the button.
      if (menuRef.current?.contains(document.activeElement) === true) {
        buttonRef.current?.focus();
      }
      setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const linkProps = { links, linkComponent: Link, pathname, onChoose: close };

  return (
    <header className="text-muted-foreground text-base">
      <div
        className={cn(
          'flex items-center justify-between',
          'gap-3 min-[921px]:gap-7',
          'px-4 py-3 min-[921px]:px-7 min-[921px]:py-3.5',
        )}
      >
        <Link
          href={homeHref}
          onClick={close}
          className={cn(
            'flex items-center gap-2.5',
            'text-[19px] font-medium tracking-[-0.02em] text-(--site-title)',
          )}
        >
          {logo}
          {name}
        </Link>
        <nav aria-label={navigationLabel} className={cn('flex flex-1', wide.only)}>
          <SiteHeaderLinks {...linkProps} className="p-3" />
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          {account}
          <button
            ref={buttonRef}
            type="button"
            aria-label={menuLabel}
            aria-expanded={isOpen}
            aria-controls={menuId}
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'grid size-[46px] cursor-pointer place-items-center text-(--site-title)',
              wide.never,
            )}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d={isOpen ? 'M18 6L6 18M6 6l12 12' : 'M3 8h18M3 16h18'} />
            </svg>
          </button>
        </div>
      </div>
      <nav
        ref={menuRef}
        id={menuId}
        aria-label={menuLabel}
        hidden={!isOpen}
        className={cn(
          'grid grid-cols-2 overflow-hidden border-t sm:grid-cols-4 [&[hidden]]:hidden',
          wide.never,
        )}
      >
        <SiteHeaderLinks
          {...linkProps}
          className="px-[18px] py-4 text-[17px] shadow-[1px_1px_0_var(--color-border)]"
        />
      </nav>
    </header>
  );
}
