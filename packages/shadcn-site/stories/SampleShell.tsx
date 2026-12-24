import type { ReactNode } from 'react';
import type { SiteShellProps } from '../src';
import { buttonClassName, SiteFooter, SiteHeader, SiteShell } from '../src';
import {
  footerLinks,
  headerLinks,
  LineIcon,
  LOGO_PATH,
  siteName,
} from './sample-content';

/** The sample site's header and footer around a page. */
export function SampleShell({
  mode,
  children,
}: Pick<SiteShellProps, 'mode'> & { children: ReactNode }) {
  return (
    <SiteShell
      mode={mode}
      header={
        <SiteHeader
          logo={<LineIcon path={LOGO_PATH} />}
          name={siteName}
          links={headerLinks}
          pathname="#pricing"
          homeHref="#"
          account={
            <div className="flex items-center gap-2">
              <a
                href="#sign-in"
                className="p-3 whitespace-nowrap hover:text-(--site-title)"
              >
                Sign in
              </a>
              <a href="#start" className={`${buttonClassName} max-[560px]:hidden`}>
                Get started
              </a>
            </div>
          }
        />
      }
      footer={
        <SiteFooter
          logo={<LineIcon path={LOGO_PATH} size={22} />}
          name={siteName}
          links={footerLinks}
        />
      }
    >
      {children}
    </SiteShell>
  );
}
