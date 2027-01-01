import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { frameColumnsClassName } from '../frame-columns';

/** A part of the menu in the page's own column, between its two hairlines. */
export function MenuColumn({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={frameColumnsClassName}>
      <div
        className={cn(
          'bg-background pointer-events-auto col-start-2 border-x border-b',
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
