import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { sidePadding } from '../class-names';

export interface SplitRowProps {
  /** For links to this part of the page. */
  id?: string;
  head: ReactNode;
  /** The right side's; it has no space of its own around its content. */
  className?: string;
  children: ReactNode;
}

/** What a section is about on the left, the section itself on the right; on a phone, one under the other. */
export function SplitRow({ id, head, className, children }: SplitRowProps) {
  return (
    <section id={id} className="grid min-[921px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className={cn(sidePadding, 'py-11 min-[921px]:py-16')}>{head}</div>
      <div className={cn('max-[920px]:border-t min-[921px]:border-l', className)}>
        {children}
      </div>
    </section>
  );
}
