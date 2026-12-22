'use client';

import type React from 'react';
import {
  Button,
  cn,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@pixpilot/shadcn';
import { ChevronRight } from 'lucide-react';

export interface CollapsibleGroupProps extends Omit<
  React.ComponentProps<typeof Collapsible>,
  'asChild'
> {
  /** The group's name, on the button that opens and closes it. */
  label: React.ReactNode;
  /** Shown left of the label. */
  icon?: React.ReactNode;
  /** Class name for the button. */
  triggerClassName?: string;
  /** Class name for the indented list. */
  contentClassName?: string;
}

/**
 * A labelled group that opens and closes on click, with its content indented
 * along a line under the icon. For sidebars, trees and settings lists; put a
 * group inside another for more levels.
 */
const CollapsibleGroup: React.FC<CollapsibleGroupProps> = ({
  label,
  icon,
  triggerClassName,
  contentClassName,
  className,
  children,
  ...props
}) => (
  <Collapsible {...props} className={cn('flex flex-col', className)}>
    <CollapsibleTrigger asChild>
      <Button
        type="button"
        variant="ghost"
        className={cn(
          // The chevron would switch Button to its tighter svg padding, out of line with its siblings.
          'text-muted-foreground group/collapsible-trigger w-full justify-start has-[>svg]:px-4',
          triggerClassName,
        )}
      >
        {icon != null && <span className="mr-1">{icon}</span>}
        <span className="min-w-0 flex-1 truncate text-left">{label}</span>
        <ChevronRight
          aria-hidden="true"
          className="transition-transform group-data-[state=open]/collapsible-trigger:rotate-90"
        />
      </Button>
    </CollapsibleTrigger>

    <CollapsibleContent
      className={cn(
        'border-border mt-1 ml-6 flex flex-col gap-1 border-l pl-2 data-[state=closed]:hidden',
        contentClassName,
      )}
    >
      {children}
    </CollapsibleContent>
  </Collapsible>
);

CollapsibleGroup.displayName = 'CollapsibleGroup';

export { CollapsibleGroup };
