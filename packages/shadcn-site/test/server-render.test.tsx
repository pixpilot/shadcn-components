// @vitest-environment node
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  CellRow,
  CentredBoard,
  ClosingBoard,
  ClosingRow,
  DottedBoard,
  NumberCircle,
  PageTop,
  QuestionList,
  RuledFrame,
  SectionGap,
  SectionHead,
  SectionTag,
  SiteFooter,
  SiteHero,
  SiteShell,
  SmallCells,
  SplitRow,
} from '../src';

const link = { href: '/start', label: 'Start' };

const parts: { name: string; part: ReactElement; expected: string }[] = [
  {
    name: 'CellRow',
    part: (
      <CellRow as="ol">
        <li>One</li>
      </CellRow>
    ),
    expected: '<li>One</li></ol>',
  },
  { name: 'CentredBoard', part: <CentredBoard>Middle</CentredBoard>, expected: 'Middle' },
  {
    name: 'ClosingBoard',
    part: <ClosingBoard title="Ready?" link={link} />,
    expected: 'href="/start"',
  },
  {
    name: 'ClosingRow',
    part: <ClosingRow title="Ready?" link={link} />,
    expected: 'href="/start"',
  },
  { name: 'DottedBoard', part: <DottedBoard>Dots</DottedBoard>, expected: 'Dots' },
  { name: 'NumberCircle', part: <NumberCircle>{2}</NumberCircle>, expected: '>2</span>' },
  {
    name: 'PageTop',
    part: (
      <PageTop title="About" aside="Card">
        Words
      </PageTop>
    ),
    expected: '>About</h1>',
  },
  {
    name: 'QuestionList',
    part: <QuestionList firstOpen items={[{ question: 'Why?', answer: 'Because.' }]} />,
    expected: '<details open=""',
  },
  {
    name: 'RuledFrame',
    part: (
      <RuledFrame>
        <main>Page</main>
      </RuledFrame>
    ),
    expected: '<main>Page</main>',
  },
  { name: 'SectionGap', part: <SectionGap />, expected: 'aria-hidden="true"' },
  {
    name: 'SectionHead',
    part: <SectionHead id="how" tag="How" title="Steps" />,
    expected: 'id="how"',
  },
  { name: 'SectionTag', part: <SectionTag>New</SectionTag>, expected: 'New' },
  {
    name: 'SiteFooter',
    part: <SiteFooter name="Acme" links={[link]} />,
    expected: 'aria-label="Footer"',
  },
  {
    name: 'SiteHero',
    part: (
      <SiteHero title="Hello" picture={<svg />}>
        Box
      </SiteHero>
    ),
    expected: '<svg></svg>',
  },
  {
    name: 'SmallCells',
    part: <SmallCells items={[{ label: 'Music', icon: <svg /> }]} />,
    expected: 'Music</li>',
  },
  { name: 'SplitRow', part: <SplitRow head="Left">Right</SplitRow>, expected: 'Right' },
];

/** The page's own element, without what is in it. */
function shellTag(mode?: 'dark' | 'light') {
  const html = renderToStaticMarkup(
    <SiteShell mode={mode}>
      <main />
    </SiteShell>,
  );
  return /^<div data-site="true" class="(?<classes>[^"]*)"/u
    .exec(html)
    ?.groups?.classes?.split(' ');
}

describe('on the server', () => {
  it.each(parts)('should render $name to a string', ({ part, expected }) => {
    expect(renderToStaticMarkup(part)).toContain(expected);
  });

  it('should set no theme class on SiteShell without mode', () => {
    expect(shellTag()).toContain('bg-background');
    expect(shellTag()).not.toContain('dark');
    expect(shellTag()).not.toContain('light');
  });

  it.each(['dark', 'light'] as const)('should set the class of mode %s', (mode) => {
    expect(shellTag(mode)).toContain(mode);
  });
});
