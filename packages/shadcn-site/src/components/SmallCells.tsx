import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';

export interface SmallCell {
  label: string;
  /** About 26 px; drawn with `currentColor`, it works in dark and light. */
  icon: ReactNode;
}

export interface SmallCellsProps {
  items: readonly SmallCell[];
}

/** Small cells, five a row (two on a phone), each an icon and a name. */
export function SmallCells({ items }: SmallCellsProps) {
  return (
    <ul className="grid grid-cols-2 overflow-hidden min-[921px]:grid-cols-5">
      {items.map(({ label, icon }) => (
        <li
          key={label}
          className={cn(
            'flex items-center justify-center gap-[13px]',
            'min-h-[84px] min-[921px]:min-h-28',
            'shadow-[1px_1px_0_var(--color-border)]',
            'text-base font-medium min-[921px]:text-lg',
            '[&>svg]:shrink-0 [&>svg]:text-(--site-title)',
          )}
        >
          {icon}
          {label}
        </li>
      ))}
    </ul>
  );
}
