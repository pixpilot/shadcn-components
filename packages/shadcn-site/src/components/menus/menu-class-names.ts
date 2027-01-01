import { cn } from '@pixpilot/shadcn';

/** On the button that opens the menu and on the one that closes it. */
export const menuButtonClassName = cn(
  'grid size-[46px] shrink-0 cursor-pointer place-items-center',
  'text-(--site-title)',
);

/**
 * A part that moves in and out with the menu. It comes from the place in
 * `--site-menu-from` and the opacity in `--site-menu-fade` (theme.css).
 */
export const menuMotionClassName = cn(
  'group-data-[state=open]/menu:animate-[site-menu-in_280ms_cubic-bezier(0.2,0.8,0.2,1)]',
  'group-data-[state=closed]/menu:animate-[site-menu-out_200ms_ease-in_forwards]',
  'motion-reduce:animate-none!',
);

/** On a link that fills its row: the ring is inside it, where nothing cuts it off. */
export const menuLinkClassName = cn(
  'flex items-center text-(--site-title)',
  'focus-visible:-outline-offset-4!',
);

/** Clear of the line at the bottom of an iPhone. */
export const menuBottomClassName = 'pb-[max(26px,env(safe-area-inset-bottom))]';
