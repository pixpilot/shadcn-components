import type { ReactNode } from 'react';
import { cn } from '@pixpilot/shadcn';
import { frameColumnsClassName } from './frame-columns';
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
    <div data-site-frame="" className={cn('min-h-svh', frameColumnsClassName)}>
      <StripedEdge />
      <div className="flex flex-col border-x [&>*]:border-b [&>main]:flex-1">
        {children}
      </div>
      <StripedEdge />
    </div>
  );
}
