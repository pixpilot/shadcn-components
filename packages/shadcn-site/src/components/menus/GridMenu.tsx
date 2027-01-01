'use client';

import type { SiteMenuProps } from '../../types';
import { cn } from '@pixpilot/shadcn';
import { SiteHeaderLinks } from '../SiteHeaderLinks';
import { menuLinkClassName, menuMotionClassName } from './menu-class-names';
import { MenuAction } from './MenuAction';
import { MenuColumn } from './MenuColumn';

/** Comes down from the header: two links a row, four on a tablet. */
export function GridMenu({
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
      <div className="min-h-0 overflow-hidden">
        <div
          className={cn(
            'max-h-full overflow-y-auto overscroll-contain',
            '[--site-menu-from:translateY(-100%)]',
            menuMotionClassName,
          )}
        >
          <MenuColumn className="bg-card">
            <nav
              aria-label={label}
              className="grid grid-cols-2 overflow-hidden sm:grid-cols-4"
            >
              <SiteHeaderLinks
                {...{ links, linkComponent, pathname }}
                className={cn(
                  menuLinkClassName,
                  'min-h-[58px] px-[18px] text-[17px]',
                  'hover:bg-accent shadow-[1px_1px_0_var(--color-border)]',
                )}
              />
            </nav>
            <MenuAction className="border-t p-4">{action}</MenuAction>
          </MenuColumn>
        </div>
      </div>
    </>
  );
}
