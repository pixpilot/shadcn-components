import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { RuledFrame } from './RuledFrame';

export interface SiteShellProps {
  header?: ReactNode;
  footer?: ReactNode;
  /** The page's `<main>`; it fills the screen when it is short. */
  children: ReactNode;
  /** Always dark or always light. Not set: the app's theme, dark under a `.dark` class. */
  mode?: 'dark' | 'light';
}

/** Around every public page: one ruled column with the header and footer. */
export function SiteShell({ header, footer, children, mode }: SiteShellProps) {
  return (
    <div
      data-site
      className={cn(
        mode,
        'bg-background text-foreground',
        'overflow-x-clip',
        'text-[17px] leading-[1.55] text-pretty antialiased',
        // Not the text's colour: a filled button's is the page's own, so its ring would not show.
        '[&_:is(a,button,summary):not([data-slot]):focus-visible]:outline-2',
        '[&_:is(a,button,summary):not([data-slot]):focus-visible]:outline-offset-[3px]',
        '[&_:is(a,button,summary):not([data-slot]):focus-visible]:outline-ring',
      )}
    >
      <RuledFrame>
        {header}
        {children}
        {footer}
      </RuledFrame>
    </div>
  );
}
