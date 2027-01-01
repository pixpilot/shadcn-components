import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';

/** The menu's button, as wide as the menu; no room is kept when it draws nothing. */
export function MenuAction({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return <div className={cn('grid gap-2.5 empty:hidden', className)}>{children}</div>;
}
