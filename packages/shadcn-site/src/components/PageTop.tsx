import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { h1ClassName, sidePadding } from '../class-names';
import { DottedBoard } from './DottedBoard';

export interface PageTopProps {
  title: ReactNode;
  /** The first words, under the title. */
  children?: ReactNode;
  /** Beside the words on dots, or under them on a phone. */
  aside?: ReactNode;
}

/** A page's title and first words. */
export function PageTop({ title, children, aside }: PageTopProps) {
  return (
    <header
      className={cn(
        aside != null && 'grid min-[921px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]',
      )}
    >
      <div className={cn(sidePadding, 'py-11 min-[921px]:py-20')}>
        <h1 className={h1ClassName}>{title}</h1>
        {children != null && (
          <div
            className={cn(
              'mt-5 max-w-[34em] space-y-3',
              'text-muted-foreground text-lg leading-[1.55] min-[921px]:text-xl',
            )}
          >
            {children}
          </div>
        )}
      </div>
      {aside != null && (
        <DottedBoard
          className={cn(
            'grid grid-cols-[minmax(0,1fr)] place-items-center',
            'p-[18px] py-9 min-[921px]:p-9',
            'max-[920px]:border-t min-[921px]:border-l',
          )}
        >
          {aside}
        </DottedBoard>
      )}
    </header>
  );
}
