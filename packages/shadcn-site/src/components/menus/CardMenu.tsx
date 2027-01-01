'use client';

import type { SiteMenuProps } from '../../types';
import { cn } from '@pixpilot/shadcn';
import { SiteHeaderLinks } from '../SiteHeaderLinks';
import { menuLinkClassName, menuMotionClassName } from './menu-class-names';
import { MenuAction } from './MenuAction';
import { MenuColumn } from './MenuColumn';

/** A small card under the menu button; most of the page stays in view. */
export function CardMenu({
  label,
  bar,
  action,
  links,
  linkComponent,
  pathname,
}: SiteMenuProps) {
  return (
    <>
      <MenuColumn>{bar}</MenuColumn>
      <div className="-mt-1.5 flex min-h-0 flex-col items-end px-5 pb-5">
        <div
          className={cn(
            'bg-popover pointer-events-auto w-[232px]',
            'overflow-y-auto overscroll-contain rounded-2xl border p-2 shadow-2xl',
            'origin-top-right [--site-menu-fade:0] [--site-menu-from:scale(0.94)]',
            menuMotionClassName,
          )}
        >
          <nav aria-label={label} className="flex flex-col">
            <SiteHeaderLinks
              {...{ links, linkComponent, pathname }}
              className={cn(
                menuLinkClassName,
                'min-h-[46px] rounded-[10px] px-3.5 text-[17px]',
                'hover:bg-accent',
              )}
            />
          </nav>
          <MenuAction className="pt-2">{action}</MenuAction>
        </div>
      </div>
    </>
  );
}
