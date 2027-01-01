import type { ComponentType, MouseEventHandler, ReactNode } from 'react';

/** A link in the header, the footer or at the end of a page. */
export interface SiteLink {
  href: string;
  label: string;
  /** Drawn before the label, only in `SheetMenu`. */
  icon?: ReactNode;
  /** The title it stands under, only in `DrawerMenu`; links of one group follow each other. */
  group?: string;
}

/** A question and its answer. */
export interface SiteQuestion {
  question: string;
  answer: string;
}

/** What the parts pass to a link. */
export interface SiteLinkComponentProps {
  href: string;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  'aria-current'?: 'page';
  children?: ReactNode;
}

/** Draws a link: `'a'`, or the router's own, such as `next/link`. */
export type SiteLinkComponent = 'a' | ComponentType<SiteLinkComponentProps>;

/** What `SiteHeader` passes to its phone menu, one of the package's or your own. */
export interface SiteMenuProps {
  /** For the menu's `<nav>`: its name for screen readers. */
  label: string;
  /** For a close button of the menu's own: its name for screen readers. */
  closeLabel: string;
  links: readonly SiteLink[];
  linkComponent: SiteLinkComponent;
  /** The address someone is on, to mark its link. */
  pathname?: string | undefined;
  /** The header's own line, with a close button in place of the menu button. */
  bar: ReactNode;
  /** The header's `menuAction`. */
  action?: ReactNode;
  /** The header's `account`, for a menu that covers it: such a menu leaves out `bar`. */
  account?: ReactNode;
}

/** Draws the phone menu. Opening, closing, focus and scrolling are the header's work. */
export type SiteMenuComponent = ComponentType<SiteMenuProps>;
