import type { ReactElement } from 'react';
import type { SiteLink, SiteLinkComponent, SiteLinkComponentProps } from '../src';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ClosingBoard, ClosingRow, SiteFooter } from '../src';

const link: SiteLink = { href: '/pricing', label: 'Pricing' };

function RouterLink({ children, ...props }: SiteLinkComponentProps) {
  return (
    <a data-router {...props}>
      {children}
    </a>
  );
}

type DrawPart = (linkComponent?: SiteLinkComponent) => ReactElement;

const parts: [string, DrawPart][] = [
  [
    'SiteFooter',
    (Link) => <SiteFooter name="Acme" links={[link]} linkComponent={Link} />,
  ],
  [
    'ClosingRow',
    (Link) => <ClosingRow title="Ready?" link={link} linkComponent={Link} />,
  ],
  [
    'ClosingBoard',
    (Link) => <ClosingBoard title="Ready?" link={link} linkComponent={Link} />,
  ],
];

describe.each(parts)('links of %s', (_name, drawPart) => {
  it('should be plain links without linkComponent', () => {
    render(drawPart());

    const drawn = screen.getByRole('link', { name: 'Pricing' });
    expect(drawn).toHaveAttribute('href', '/pricing');
    expect(drawn).not.toHaveAttribute('data-router');
  });

  it('should be drawn by linkComponent when given', () => {
    render(drawPart(RouterLink));

    const drawn = screen.getByRole('link', { name: 'Pricing' });
    expect(drawn).toHaveAttribute('href', '/pricing');
    expect(drawn).toHaveAttribute('data-router');
  });
});
