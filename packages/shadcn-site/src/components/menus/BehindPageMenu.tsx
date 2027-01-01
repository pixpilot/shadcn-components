'use client';

import type { SiteMenuProps } from '../../types';
import { cn } from '@pixpilot/shadcn';
import { useLayoutEffect, useRef } from 'react';
import { SiteHeaderLinks } from '../SiteHeaderLinks';
import {
  menuBottomClassName,
  menuLinkClassName,
  menuMotionClassName,
} from './menu-class-names';
import { MenuAction } from './MenuAction';
import { MenuClose } from './MenuClose';

/**
 * The page becomes a small card at the left, with the menu beside it. The page
 * moves by theme.css, so it needs `SiteShell` around the header.
 */
export function BehindPageMenu({
  label,
  closeLabel,
  action,
  account,
  links,
  linkComponent,
  pathname,
}: SiteMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Where the part of the page in view begins; it can't scroll while the menu is open.
  useLayoutEffect(() => {
    const site = ref.current?.closest<HTMLElement>('[data-site]');
    site?.style.setProperty('--site-page-top', `${window.scrollY}px`);
    return () => {
      site?.style.removeProperty('--site-page-top');
    };
  }, []);

  return (
    <div
      ref={ref}
      data-page-aside=""
      className={cn(
        'pointer-events-auto ml-auto flex h-full flex-col',
        'w-[calc(100%-32%)] pr-7 pl-4',
        'overflow-y-auto overscroll-contain pt-3',
        '[--site-menu-fade:0] [--site-menu-from:translateX(40px)]',
        menuMotionClassName,
        menuBottomClassName,
      )}
    >
      <MenuClose label={closeLabel} className="self-end" />
      <nav aria-label={label} className="mt-5 flex flex-col">
        <SiteHeaderLinks
          {...{ links, linkComponent, pathname }}
          className={cn(
            menuLinkClassName,
            '-mx-2 min-h-[58px] rounded-[10px] px-2',
            'text-[25px] font-medium tracking-[-0.03em]',
            'hover:bg-accent',
          )}
        />
      </nav>
      <div className="mt-auto pt-7">
        <MenuAction>{action}</MenuAction>
        <div className="flex justify-center pt-2.5 empty:hidden">{account}</div>
      </div>
    </div>
  );
}
