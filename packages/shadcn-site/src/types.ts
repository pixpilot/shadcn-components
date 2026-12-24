import type { ComponentType, MouseEventHandler, ReactNode } from 'react';

/** A link in the header, the footer or at the end of a page. */
export interface SiteLink {
  href: string;
  label: string;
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
