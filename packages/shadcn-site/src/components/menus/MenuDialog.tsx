'use client';

import type { MouseEvent, ReactNode, RefObject } from 'react';
import { cn } from '@pixpilot/shadcn';
import { Content, Overlay, Portal, Title } from '@radix-ui/react-dialog';
import { useRef } from 'react';

export interface MenuDialogProps {
  label: string;
  /** The page's own element, whose colours the menu takes; not set, `<body>`. */
  container: HTMLElement | null;
  buttonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  /** Hides it where the links fit on one line. */
  className: string;
  children: ReactNode;
}

/**
 * What every phone menu shares: it covers the page and dims it, keeps the page
 * from scrolling and the keyboard inside, and closes with Escape, a press
 * beside it or a choice.
 */
export function MenuDialog({
  label,
  container,
  buttonRef,
  onClose,
  className,
  children,
}: MenuDialogProps) {
  const hasChosen = useRef(false);

  const onClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element) || event.target.closest('a') == null) return;
    hasChosen.current = true;
    onClose();
  };

  return (
    <Portal container={container}>
      <Overlay
        className={cn(
          'fixed inset-0 z-50 bg-(--site-scrim) [--site-menu-fade:0]',
          'data-[state=open]:animate-[site-menu-in_220ms_ease]',
          'data-[state=closed]:animate-[site-menu-out_200ms_ease_forwards]',
          'motion-reduce:animate-none!',
          className,
        )}
      />
      <Content
        data-site-menu=""
        aria-describedby={undefined}
        onClick={onClick}
        onOpenAutoFocus={() => {
          hasChosen.current = false;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          // After a choice, going back to the button would undo the glide to it.
          if (!hasChosen.current) buttonRef.current?.focus({ preventScroll: true });
        }}
        // A press beside the menu's parts lands on the dimmed page and closes it.
        style={{ pointerEvents: 'none' }}
        className={cn(
          'group/menu text-muted-foreground text-base outline-none',
          'fixed inset-y-0 left-0 z-50 flex flex-col',
          'right-[var(--removed-body-scroll-bar-size,0px)]',
          'data-[state=closed]:animate-[site-menu-wait_200ms]',
          'motion-reduce:animate-none!',
          className,
        )}
      >
        <Title className="sr-only">{label}</Title>
        {children}
      </Content>
    </Portal>
  );
}
