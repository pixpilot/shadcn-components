import { cn } from '@pixpilot/shadcn';

export interface NumberCircleProps {
  children: number;
}

/** A step's number. The list or title around it says the order to screen readers. */
export function NumberCircle({ children }: NumberCircleProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-[42px] shrink-0 place-items-center',
        'border-input bg-background rounded-full border',
        'font-mono text-[17px] leading-none text-(--site-number)',
      )}
    >
      {children}
    </span>
  );
}
