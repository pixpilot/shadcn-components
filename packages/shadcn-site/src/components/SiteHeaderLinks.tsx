import type { SiteLink, SiteLinkComponent } from '../types';
import { cn } from '@pixpilot/shadcn';

export interface SiteHeaderLinksProps {
  links: readonly SiteLink[];
  linkComponent: SiteLinkComponent;
  pathname?: string | undefined;
  className: string;
  onChoose: () => void;
}

/** The header's links, in the row and in the menu; the current page's is marked. */
export function SiteHeaderLinks({
  links,
  linkComponent: Link,
  pathname,
  className,
  onChoose,
}: SiteHeaderLinksProps) {
  return (
    <>
      {links.map(({ href, label }) => {
        const isHere = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={onChoose}
            aria-current={isHere ? 'page' : undefined}
            className={cn(
              'whitespace-nowrap hover:text-(--site-title)',
              isHere && 'text-(--site-title)',
              className,
            )}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}
