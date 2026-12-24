import type { ReactNode } from 'react';
import type { SiteLink, SiteLinkComponent } from '../types';
import { cn } from '@pixpilot/shadcn';

export interface SiteFooterProps {
  logo?: ReactNode;
  name: ReactNode;
  links: readonly SiteLink[];
  linkComponent?: SiteLinkComponent;
  /** The links' name for screen readers. */
  navigationLabel?: string;
}

/** The footer of every public page. */
export function SiteFooter({
  logo,
  name,
  links,
  linkComponent: Link = 'a',
  navigationLabel = 'Footer',
}: SiteFooterProps) {
  return (
    <footer
      className={cn(
        'flex flex-wrap items-center justify-between',
        'gap-x-8 gap-y-2.5',
        'px-7 py-5',
        'text-muted-foreground text-base',
      )}
    >
      <span className="flex items-center gap-2.5 text-(--site-title)">
        {logo}
        {name}
      </span>
      <nav aria-label={navigationLabel} className="flex flex-wrap">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="px-2.5 py-[11px] hover:text-(--site-title)"
          >
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
