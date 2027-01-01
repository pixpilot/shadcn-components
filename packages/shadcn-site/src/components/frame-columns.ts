import { cn } from '@pixpilot/shadcn';

/** The page's column with its two edges; the menus stand in the same one. */
export const frameColumnsClassName = cn(
  'grid grid-cols-[12px_minmax(0,1fr)_12px]',
  'min-[921px]:grid-cols-[minmax(20px,1fr)_minmax(0,1280px)_minmax(20px,1fr)]',
);
