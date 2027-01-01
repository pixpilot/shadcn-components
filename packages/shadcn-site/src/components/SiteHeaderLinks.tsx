import type { ReactNode } from 'react';
import type { SiteLink, SiteLinkComponent } from '../types';
import { cn } from '@pixpilot/shadcn';

export interface SiteHeaderLinksProps {
  links: readonly SiteLink[];
  linkComponent: SiteLinkComponent;
  pathname?: string | undefined;
  /** Each link's own classes. */
  className?: string;
  /** What is in a link; not set, its label. `index` counts from 0. */
  children?: (link: SiteLink, index: number) => ReactNode;
}

/** The header's links, in the row and in every menu; the current page's is marked. */
export function SiteHeaderLinks({
  links,
  linkComponent: Link,
  pathname,
  className,
  children,
}: SiteHeaderLinksProps) {
  return (
    <>
      {links.map((link, index) => {
        const isHere = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isHere ? 'page' : undefined}
            className={cn(
              'whitespace-nowrap hover:text-(--site-title)',
              isHere && 'text-(--site-title)',
              className,
            )}
          >
            {children == null ? link.label : children(link, index)}
          </Link>
        );
      })}
    </>
  );
}
