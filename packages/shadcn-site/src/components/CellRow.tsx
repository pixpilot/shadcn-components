import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';

export interface CellRowProps {
  /** `ol` when the order counts; its cells are then `li`. */
  as?: 'div' | 'ol';
  columns?: 2 | 3;
  children: ReactNode;
}

/** Cells side by side that share a hairline; on a phone, one under the other. */
export function CellRow({ as: Tag = 'div', columns = 3, children }: CellRowProps) {
  return (
    <Tag
      className={cn(
        'grid',
        columns === 2 ? 'min-[921px]:grid-cols-2' : 'min-[921px]:grid-cols-3',
        '[&>*]:flex [&>*]:flex-col [&>*]:items-start',
        'max-[920px]:[&>*]:px-[18px] max-[920px]:[&>*]:pt-6 max-[920px]:[&>*]:pb-7',
        'min-[921px]:[&>*]:px-8 min-[921px]:[&>*]:pb-9',
        'max-[920px]:[&>*+*]:border-t min-[921px]:[&>*+*]:border-l',
      )}
    >
      {children}
    </Tag>
  );
}
