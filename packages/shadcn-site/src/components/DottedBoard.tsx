import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { dotsClassName } from '../class-names';

export interface DottedBoardProps {
  className?: string;
  children?: ReactNode;
}

/** A grid of small dots behind what is on it. */
export function DottedBoard({ className, children }: DottedBoardProps) {
  return <div className={cn(dotsClassName, className)}>{children}</div>;
}
