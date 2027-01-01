'use client';

import { cn } from '@pixpilot/shadcn';
import { Close } from '@radix-ui/react-dialog';
import { menuButtonClassName } from './menu-class-names';
import { MenuButtonIcon } from './MenuButtonIcon';

export interface MenuCloseProps {
  label: string;
  className?: string;
}

/** The cross that closes the menu. */
export function MenuClose({ label, className }: MenuCloseProps) {
  return (
    <Close aria-label={label} className={cn(menuButtonClassName, className)}>
      <MenuButtonIcon isOpen />
    </Close>
  );
}
