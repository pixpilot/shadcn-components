import type { Meta, StoryObj } from '@storybook/react';
import {
  CellRow,
  CentredBoard,
  ClosingBoard,
  ClosingRow,
  DottedBoard,
  h1ClassName,
  h2ClassName,
  h3ClassName,
  mainButtonClassName,
  NumberCircle,
  PageTop,
  QuestionList,
  SectionGap,
  SectionHead,
  sectionsClassName,
  SectionTag,
  SiteHero,
  SiteShell,
  SmallCells,
  SplitRow,
  textLinkClassName,
} from '../src';
import { examples, questions, smallCells, steps } from './sample-content';
import { SamplePicture } from './SamplePicture';
import { SampleShell } from './SampleShell';
import '../src/theme.css';

const meta: Meta<typeof SiteShell> = {
  title: 'Site/Pages',
  component: SiteShell,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    mode: { control: 'inline-radio', options: [undefined, 'dark', 'light'] },
    header: { control: false },
    footer: { control: false },
    children: { control: false },
  },
};

export default meta;

type Story = StoryObj<typeof SiteShell>;

/** Every part a home page can use. */
export const HomePage: Story = {
  render: ({ mode }) => (
    <SampleShell mode={mode}>
      <main className={sectionsClassName}>
        <SiteHero
          title="One place for every note you take."
          text="Write it once and find it again in a second, on any computer or phone."
          picture={<SamplePicture />}
        >
          <a href="#start" className={mainButtonClassName}>
            Start writing
          </a>
        </SiteHero>
        <SectionHead
          id="examples"
          tag="Examples"
          title="See what fits on a page"
          text="Pick one to start from. Then change anything you like."
        />
        <CellRow>
          {examples.map(({ title, text }) => (
            <article key={title} className="min-[921px]:pt-8">
              <DottedBoard className="bg-card mb-[26px] h-[250px] w-full rounded-2xl border" />
              <h3 className={h3ClassName}>{title}</h3>
              <p className="text-muted-foreground mt-3">{text}</p>
            </article>
          ))}
        </CellRow>
        <SectionHead id="how" tag="How it works" title="From a thought to a page" />
        <CellRow as="ol">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="min-[921px]:pt-9">
              <NumberCircle>{index + 1}</NumberCircle>
              <h3 className={`${h3ClassName} mt-[26px]`}>{title}</h3>
              <p className="text-muted-foreground mt-3 mb-2 text-lg leading-[1.55]">
                {text}
              </p>
            </li>
          ))}
        </CellRow>
        <SectionGap />
        <SmallCells items={smallCells} />
        <SectionGap />
        <SplitRow
          id="questions"
          head={
            <>
              <SectionTag>Questions</SectionTag>
              <h2 className={h2ClassName}>Good to know</h2>
            </>
          }
        >
          <QuestionList items={questions} firstOpen />
        </SplitRow>
        <SectionGap />
        <ClosingBoard
          title="What will you write?"
          link={{ href: '#start', label: 'Start writing' }}
        />
      </main>
    </SampleShell>
  ),
};

/** A page with a title, a card beside it, and a closing line. */
export const InnerPage: Story = {
  render: ({ mode }) => (
    <SampleShell mode={mode}>
      <main className={sectionsClassName}>
        <PageTop
          title="Contact"
          aside={
            <div className="bg-card w-full max-w-sm rounded-2xl border p-6">
              <a href="#mail" className={textLinkClassName}>
                hello@example.com
              </a>
            </div>
          }
        >
          <p>Write to us about anything. A person reads every message.</p>
        </PageTop>
        <CellRow columns={2}>
          {examples.slice(0, 2).map(({ title, text }) => (
            <article key={title} className="min-[921px]:pt-8">
              <h2 className={h3ClassName}>{title}</h2>
              <p className="text-muted-foreground mt-3">{text}</p>
            </article>
          ))}
        </CellRow>
        <ClosingRow
          title="Ready to start?"
          link={{ href: '#start', label: 'Start writing' }}
        />
      </main>
    </SampleShell>
  ),
};

/** One thing in the middle: signing in, a message, an address that doesn't exist. */
export const ShortPage: Story = {
  render: ({ mode }) => (
    <SampleShell mode={mode}>
      <main className="grid">
        <CentredBoard>
          <div className="px-[18px] text-center">
            <h1 className={h1ClassName}>This page doesn’t exist</h1>
            <p className="text-muted-foreground mt-5 mb-8 text-lg">
              The link may be old, or have a typing mistake in it.
            </p>
            <a href="#home" className={mainButtonClassName}>
              Go to the home page
            </a>
          </div>
        </CentredBoard>
      </main>
    </SampleShell>
  ),
};
