import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { DottedBoard } from './DottedBoard';

export interface CentredBoardProps {
  children: ReactNode;
}

/** One thing in the middle of the page, on dots: signing in, a message. Make its `<main>` a grid, so it fills the page. */
export function CentredBoard({ children }: CentredBoardProps) {
  return (
    <DottedBoard
      className={cn(
        'grid grid-cols-[minmax(0,1fr)] items-center',
        'py-12 min-[921px]:py-20',
        // Shared sign-in screens ask for a whole screen, which the header and footer already share.
        '[&_.min-h-screen]:min-h-0',
        '[&_:is(h1,h2)]:font-medium [&_:is(h1,h2)]:tracking-[-0.03em]',
      )}
    >
      {children}
    </DottedBoard>
  );
}
