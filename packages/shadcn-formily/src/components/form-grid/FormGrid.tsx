import type React from 'react';
import { cn } from '@pixpilot/shadcn';

export interface IFormGridProps extends React.HTMLAttributes<HTMLDivElement> {}

export function FormGrid({ className, children, ...rest }: IFormGridProps) {
  return (
    <div {...rest} className={cn('grid gap-4', className)}>
      {children}
    </div>
  );
}
