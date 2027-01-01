'use client';

import type { ReactNode } from 'react';
import type { SiteMenuProps } from '../../types';
import { cn } from '@pixpilot/shadcn';
import { RuledFrame } from '../RuledFrame';
import { menuBottomClassName, menuMotionClassName } from './menu-class-names';
import { MenuAction } from './MenuAction';

export interface MenuScreenProps extends Pick<SiteMenuProps, 'label' | 'bar' | 'action'> {
  /** The links' own layout; they share the height that is free. */
  className?: string;
  children: ReactNode;
}

/**
 * A menu that fills the screen, with the header on top and the button at the
 * bottom. For a menu of your own: put the links in it.
 */
export function MenuScreen({ label, bar, action, className, children }: MenuScreenProps) {
  return (
    <div
      className={cn(
        'bg-background pointer-events-auto h-full overflow-y-auto overscroll-contain',
        '[--site-menu-fade:0]',
        menuMotionClassName,
      )}
    >
      <RuledFrame>
        <div className="bg-background sticky top-0 z-10">{bar}</div>
        <div className="flex flex-1 flex-col">
          <nav aria-label={label} className={cn('flex flex-1 flex-col', className)}>
            {children}
          </nav>
          <MenuAction className={cn('px-[18px] pt-[18px]', menuBottomClassName)}>
            {action}
          </MenuAction>
        </div>
      </RuledFrame>
    </div>
  );
}
