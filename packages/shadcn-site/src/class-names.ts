import { cn } from '@pixpilot/shadcn';

/* The public pages' type and buttons. 921 px is where one column becomes many. */

/** The space beside a section's words. */
export const sidePadding = 'px-[18px] min-[921px]:px-12';

/** On a page's `<main>`: a hairline between its sections. */
export const sectionsClassName = '[&>*+*]:border-t';

export const h1ClassName = cn(
  'text-[clamp(44px,4.4vw,60px)] leading-[1.02] tracking-[-0.05em]',
  'font-medium text-balance text-(--site-title)',
);

export const h2ClassName = cn(
  'text-[clamp(34px,3.9vw,56px)] leading-[1.06] tracking-[-0.045em]',
  'font-medium text-balance text-(--site-title)',
);

export const h3ClassName = cn(
  'text-[23px] leading-[1.2] tracking-[-0.025em]',
  'font-medium text-(--site-title)',
);

/** The quiet button, with a line around it. */
export const buttonClassName = cn(
  'inline-flex items-center justify-center',
  'min-h-[46px] px-5',
  'border-input bg-background rounded-[10px] border',
  'font-medium whitespace-nowrap text-(--site-title)',
  'hover:bg-primary hover:text-primary-foreground',
);

/** The filled button, for the one thing to do next. */
export const mainButtonClassName = cn(
  'inline-flex items-center justify-center',
  'min-h-14 px-8',
  'bg-primary rounded-[12px] hover:bg-(--site-button-hover)',
  'text-primary-foreground text-lg font-semibold whitespace-nowrap',
);

/** A link inside a sentence. */
export const textLinkClassName = cn(
  'hover:text-muted-foreground text-(--site-title)',
  'underline underline-offset-[5px]',
);

/** A grid of small dots, 24 px apart. */
export const dotsClassName =
  'bg-[radial-gradient(var(--site-dots)_1px,transparent_1.3px)] bg-size-[24px_24px]';
