import type { ReactNode } from 'react';
import type { SiteLink, SiteLinkComponent } from '../types';
import { cn } from '@pixpilot/shadcn';
import { h2ClassName, mainButtonClassName } from '../class-names';
import { DottedBoard } from './DottedBoard';

export interface ClosingBoardProps {
  title: ReactNode;
  link: SiteLink;
  linkComponent?: SiteLinkComponent;
}

/** The home page's last line, large and in the middle, with what to do next. */
export function ClosingBoard({
  title,
  link,
  linkComponent: Link = 'a',
}: ClosingBoardProps) {
  return (
    <section>
      <DottedBoard className="px-6 pt-[104px] pb-28 text-center">
        <h2 className={cn(h2ClassName, 'text-[clamp(42px,5.6vw,80px)] leading-[1.06]')}>
          {title}
        </h2>
        <Link href={link.href} className={cn(mainButtonClassName, 'mt-[30px]')}>
          {link.label}
        </Link>
      </DottedBoard>
    </section>
  );
}
