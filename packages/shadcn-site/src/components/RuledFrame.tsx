import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { StripedEdge } from './StripedEdge';

export interface RuledFrameProps {
  children: ReactNode;
}

/**
 * One column with a hairline down each side and under each of its children,
 * and striped edges beside it. At least as tall as the screen: `main` grows.
 */
export function RuledFrame({ children }: RuledFrameProps) {
  return (
    <div
      className={cn(
        'grid min-h-svh grid-cols-[12px_minmax(0,1fr)_12px]',
        'min-[921px]:grid-cols-[minmax(20px,1fr)_minmax(0,1280px)_minmax(20px,1fr)]',
      )}
    >
      <StripedEdge />
      <div className="flex flex-col border-x [&>*]:border-b [&>main]:flex-1">
        {children}
      </div>
      <StripedEdge />
    </div>
  );
}
