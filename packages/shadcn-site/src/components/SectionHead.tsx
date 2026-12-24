import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { h2ClassName, sidePadding } from '../class-names';
import { SectionTag } from './SectionTag';

export interface SectionHeadProps {
  /** For links to this part of the page. */
  id?: string;
  tag?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
}

/** A section's title across the whole column, with the cells under it. */
export function SectionHead({ id, tag, title, text }: SectionHeadProps) {
  return (
    <section id={id} className={cn(sidePadding, 'pt-[40px] pb-12 min-[921px]:pt-[60px]')}>
      {tag != null && <SectionTag>{tag}</SectionTag>}
      <h2 className={h2ClassName}>{title}</h2>
      {text != null && <p className="text-muted-foreground mt-3.5 text-[19px]">{text}</p>}
    </section>
  );
}
