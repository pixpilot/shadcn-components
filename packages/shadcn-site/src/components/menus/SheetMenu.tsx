'use client';

import type { SiteMenuProps } from '../../types';
import { cn } from '@pixpilot/shadcn';
import { Close } from '@radix-ui/react-dialog';
import { SiteHeaderLinks } from '../SiteHeaderLinks';
import {
  menuBottomClassName,
  menuLinkClassName,
  menuMotionClassName,
} from './menu-class-names';
import { MenuAction } from './MenuAction';
import { MenuColumn } from './MenuColumn';

/** Comes up from the bottom, near the thumb. Shows each link's `icon`. */
export function SheetMenu({
  label,
  closeLabel,
  bar,
  action,
  links,
  linkComponent,
  pathname,
}: SiteMenuProps) {
  return (
    <>
      <MenuColumn>{bar}</MenuColumn>
      <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden pt-3">
        <div
          className={cn(
            'bg-popover pointer-events-auto mx-auto w-full max-w-[560px]',
            'overflow-y-auto overscroll-contain rounded-t-[22px] border-t px-5',
            '[--site-menu-from:translateY(100%)]',
            menuMotionClassName,
            menuBottomClassName,
          )}
        >
          <Close
            aria-label={closeLabel}
            className="grid h-11 w-full cursor-pointer place-items-center"
          >
            <span className="bg-input h-[5px] w-10 rounded-full" />
          </Close>
          <nav aria-label={label} className="flex flex-col">
            <SiteHeaderLinks
              {...{ links, linkComponent, pathname }}
              className={cn(
                menuLinkClassName,
                'min-h-[52px] gap-4 rounded-[10px] px-2 text-lg',
                'hover:bg-accent',
              )}
            >
              {({ icon, label: words }) => (
                <>
                  {icon != null && (
                    <span className="text-muted-foreground flex shrink-0">{icon}</span>
                  )}
                  {words}
                </>
              )}
            </SiteHeaderLinks>
          </nav>
          <MenuAction className="pt-4">{action}</MenuAction>
        </div>
      </div>
    </>
  );
}
