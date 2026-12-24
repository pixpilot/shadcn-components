import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';

export interface SectionTagProps {
  children: ReactNode;
}

/** The small pill above a section's title. */
export function SectionTag({ children }: SectionTagProps) {
  return (
    <span
      className={cn(
        'mb-[22px] inline-flex px-4 py-[5px]',
        'border-input rounded-full border',
        'text-base text-(--site-title)',
      )}
    >
      {children}
    </span>
  );
}
