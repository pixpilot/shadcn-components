import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { h1ClassName, sidePadding } from '../class-names';

export interface SiteHeroProps {
  title: ReactNode;
  text?: ReactNode;
  /** The app's own drawing, on the right; under the words when there is no room. */
  picture?: ReactNode;
  /** What to do first, across the whole column: a button, a box to type in. */
  children?: ReactNode;
}

/** The top of the home page. */
export function SiteHero({ title, text, picture, children }: SiteHeroProps) {
  return (
    <section>
      <div
        className={cn(
          'grid items-center',
          picture != null && 'min-[921px]:grid-cols-[minmax(0,1fr)_46.155%]',
          'min-[921px]:gap-x-10 min-[1200px]:gap-x-[72px]',
          'px-[18px] sm:px-10 lg:px-14',
          'py-5 sm:pt-5 sm:pb-2 lg:py-10 xl:py-15',
        )}
      >
        <div className="max-[600px]:text-center">
          <h1 className={h1ClassName}>{title}</h1>
          {text != null && (
            <p
              className={cn(
                'max-w-[23em] max-[600px]:mx-auto',
                'mt-5 max-[600px]:mt-3.5 max-[600px]:mb-2.5',
                'text-xl leading-[1.55] max-[600px]:text-lg max-[600px]:leading-normal',
                'text-muted-foreground',
              )}
            >
              {text}
            </p>
          )}
        </div>
        {picture != null && (
          <div
            className={cn(
              'relative mx-auto',
              'w-[85%] min-[921px]:w-full',
              'mt-2 min-[600px]:mt-10 min-[921px]:mt-0',
            )}
          >
            {picture}
          </div>
        )}
      </div>
      {children != null && (
        <div className={cn(sidePadding, 'pt-6 pb-7 max-[600px]:pt-4')}>{children}</div>
      )}
    </section>
  );
}
