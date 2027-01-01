import type { SiteLink } from '../../types';

export interface LinkGroup {
  title: string | undefined;
  links: SiteLink[];
}

/** The links by their `group`, in the order each group first appears. */
export function groupLinks(links: readonly SiteLink[]): LinkGroup[] {
  const groups = new Map<string | undefined, SiteLink[]>();
  links.forEach((link) => {
    const found = groups.get(link.group);
    if (found) found.push(link);
    else groups.set(link.group, [link]);
  });
  return [...groups].map(([title, grouped]) => ({ title, links: grouped }));
}
