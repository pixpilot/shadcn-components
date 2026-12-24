import type { ReactNode } from 'react';
import type { SiteLink, SiteLinkComponent } from '../types';
import { cn } from '@pixpilot/shadcn';
import { h2ClassName, mainButtonClassName, sidePadding } from '../class-names';
import { DottedBoard } from './DottedBoard';

export interface ClosingRowProps {
  title: ReactNode;
  link: SiteLink;
  linkComponent?: SiteLinkComponent;
}

/** A page's last line and what to do next, on dots. */
export function ClosingRow({ title, link, linkComponent: Link = 'a' }: ClosingRowProps) {
  return (
    <section>
      <DottedBoard
        className={cn(
          sidePadding,
          'flex flex-wrap items-center justify-between gap-x-10 gap-y-7',
          'py-14 min-[921px]:py-20',
        )}
      >
        <h2 className={h2ClassName}>{title}</h2>
        <Link href={link.href} className={mainButtonClassName}>
          {link.label}
        </Link>
      </DottedBoard>
    </section>
  );
}
