'use client';

import type { SiteMenuProps } from '../../types';
import { cn } from '@pixpilot/shadcn';
import { SiteHeaderLinks } from '../SiteHeaderLinks';
import { menuLinkClassName } from './menu-class-names';
import { MenuScreen } from './MenuScreen';

/** Fills the screen with large links, one per line. */
export function FullScreenMenu({
  label,
  bar,
  action,
  links,
  linkComponent,
  pathname,
}: SiteMenuProps) {
  return (
    <MenuScreen label={label} bar={bar} action={action}>
      <SiteHeaderLinks
        {...{ links, linkComponent, pathname }}
        className={cn(
          menuLinkClassName,
          'min-h-[52px] flex-1 border-b px-[18px]',
          'text-[30px] leading-[1.1] font-medium tracking-[-0.04em]',
          'hover:bg-accent',
        )}
      />
    </MenuScreen>
  );
}
