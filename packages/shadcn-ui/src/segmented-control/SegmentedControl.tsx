'use client';

import type { ToggleGroupItemProps } from '@pixpilot/shadcn';
import { cn, ToggleGroup, ToggleGroupItem } from '@pixpilot/shadcn';
import * as React from 'react';

type SegmentedControlRootProps = Omit<
  React.ComponentPropsWithoutRef<'div'>,
  'defaultValue' | 'dir'
>;

export interface SegmentedControlProps<
  TValue extends string = string,
> extends SegmentedControlRootProps {
  /** The chosen segment, when controlled. */
  value?: TValue;
  /** The segment chosen at first, when uncontrolled. */
  defaultValue?: TValue;
  /** Called when another segment is chosen, never with an empty value. */
  onValueChange?: (value: TValue) => void;
  /** Disables every segment. */
  disabled?: boolean;
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * A rounded track of two or more choices, with the chosen one as a filled pill.
 * One is always chosen: pressing it again keeps it.
 */
export function SegmentedControl<TValue extends string = string>({
  value: controlledValue,
  defaultValue,
  onValueChange,
  className,
  ...props
}: SegmentedControlProps<TValue>) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;

  const handleValueChange = (next: string) => {
    // Radix sends '' when the chosen item is pressed again.
    if (next === '') return;
    if (!isControlled) setUncontrolledValue(next as TValue);
    onValueChange?.(next as TValue);
  };

  return (
    <ToggleGroup
      {...props}
      type="single"
      value={value ?? ''}
      onValueChange={handleValueChange}
      // Any spacing but 0 keeps ToggleGroup's square inner corners off.
      spacing={1}
      className={cn('bg-muted h-9 rounded-full p-[3px]', className)}
    />
  );
}

export type SegmentedControlItemProps = Omit<ToggleGroupItemProps, 'variant' | 'size'>;

/** One choice in a `SegmentedControl`. */
export function SegmentedControlItem({ className, ...props }: SegmentedControlItemProps) {
  return (
    <ToggleGroupItem
      {...props}
      className={cn(
        'text-muted-foreground hover:text-foreground h-full min-w-20 rounded-full px-4 hover:bg-transparent',
        'data-[state=on]:bg-foreground data-[state=on]:text-background data-[state=on]:shadow-sm',
        className,
      )}
    />
  );
}
