import type { ReactNode } from 'react';
import type React from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@pixpilot/shadcn';
import { useState } from 'react';

interface SidebarTooltipProps {
  label: ReactNode;
  /** Keeps the tooltip hidden, e.g. while the trigger's own pop-up is open. */
  disabled?: boolean;
  /** The trigger: one element that accepts button props and a ref. */
  children: ReactNode;
}

/** Names an icon-only sidebar button on hover and on keyboard focus. */
export const SidebarTooltip: React.FC<SidebarTooltipProps> = ({
  label,
  disabled = false,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Tooltip open={isOpen && !disabled} onOpenChange={setIsOpen}>
      <TooltipTrigger
        asChild
        onFocus={(event) => {
          // A closing pop-up hands focus back to its trigger. After a mouse
          // click that must not bring the tooltip up again.
          if (!event.currentTarget.matches(':focus-visible')) event.preventDefault();
        }}
      >
        {children}
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
};
