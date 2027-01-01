'use client';

import type { SiteMenuProps } from '../../types';
import { cn } from '@pixpilot/shadcn';
import { SiteHeaderLinks } from '../SiteHeaderLinks';
import { groupLinks } from './group-links';
import {
  menuBottomClassName,
  menuLinkClassName,
  menuMotionClassName,
} from './menu-class-names';
import { MenuAction } from './MenuAction';
import { MenuClose } from './MenuClose';

/** Comes in from the right, beside the dimmed page. Titles the links by their `group`. */
export function DrawerMenu({
  label,
  closeLabel,
  action,
  account,
  links,
  linkComponent,
  pathname,
}: SiteMenuProps) {
  return (
    <div
      className={cn(
        'bg-card pointer-events-auto ml-auto flex h-full flex-col',
        'w-[304px] max-w-[calc(100%-48px)]',
        'overflow-y-auto overscroll-contain border-l px-[27px] pt-3',
        '[--site-menu-from:translateX(100%)]',
        menuMotionClassName,
        menuBottomClassName,
      )}
    >
      <MenuClose label={closeLabel} className="self-end" />
      <nav aria-label={label} className="mt-5 flex flex-col gap-[22px]">
        {groupLinks(links).map(({ title, links: grouped }) => (
          <div key={title ?? ''} className="flex flex-col">
            {title != null && <p className="pb-1 text-sm leading-5">{title}</p>}
            <SiteHeaderLinks
              links={grouped}
              {...{ linkComponent, pathname }}
              className={cn(
                menuLinkClassName,
                '-mx-2 min-h-[46px] rounded-[10px] px-2',
                'text-[19px] tracking-[-0.015em]',
                'hover:bg-accent',
              )}
            />
          </div>
        ))}
      </nav>
      <div className="mt-auto pt-7">
        <MenuAction>{action}</MenuAction>
        <div className="flex justify-center pt-2.5 empty:hidden">{account}</div>
      </div>
    </div>
  );
}
