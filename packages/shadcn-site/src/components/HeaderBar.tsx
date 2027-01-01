import type { ReactNode } from 'react';
import type { SiteLinkComponent } from '../types';
import { cn } from '@pixpilot/shadcn';

export interface HeaderBarProps {
  logo?: ReactNode;
  name: ReactNode;
  homeHref: string;
  linkComponent: SiteLinkComponent;
  account?: ReactNode;
  /** The button that opens or closes the menu. */
  button: ReactNode;
  /** The row of links. */
  children?: ReactNode;
}

/** The header's one line, on the page and again over it while the menu is open. */
export function HeaderBar({
  logo,
  name,
  homeHref,
  linkComponent: Link,
  account,
  button,
  children,
}: HeaderBarProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between',
        'gap-3 min-[921px]:gap-7',
        'px-4 py-3 min-[921px]:px-7 min-[921px]:py-3.5',
      )}
    >
      <Link
        href={homeHref}
        className={cn(
          'flex items-center gap-2.5',
          'text-[19px] font-medium tracking-[-0.02em] text-(--site-title)',
        )}
      >
        {logo}
        {name}
      </Link>
      {children}
      <div className="flex items-center gap-1 sm:gap-2">
        {account}
        {button}
      </div>
    </div>
  );
}
