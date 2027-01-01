import type { Meta, StoryObj } from '@storybook/react';
import type { SiteMenuComponent, SiteMenuProps } from '../src';
import {
  BehindPageMenu,
  CardMenu,
  DrawerMenu,
  FullScreenMenu,
  GridMenu,
  MenuScreen,
  PageTop,
  sectionsClassName,
  SheetMenu,
  SiteHeaderLinks,
  SiteShell,
} from '../src';
import { examples } from './sample-content';
import { SampleShell } from './SampleShell';
import '../src/theme.css';

/* Under 1160 px wide; press the menu button. */

const meta: Meta<typeof SiteShell> = {
  title: 'Site/Phone menu',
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

function menuStory(menu: SiteMenuComponent): Story {
  return {
    render: ({ mode }) => (
      <SampleShell mode={mode} menu={menu}>
        <main className={sectionsClassName}>
          {['examples', 'how', 'pricing', 'developers', 'guide', 'questions'].map(
            (id) => (
              <section key={id} id={id}>
                <PageTop title={id}>
                  {examples.map(({ title, text }) => (
                    <p key={title}>{text}</p>
                  ))}
                </PageTop>
              </section>
            ),
          )}
        </main>
      </SampleShell>
    ),
  };
}

/** The default. */
export const FullScreen = menuStory(FullScreenMenu);
export const Grid = menuStory(GridMenu);
export const Sheet = menuStory(SheetMenu);
export const Drawer = menuStory(DrawerMenu);
export const Card = menuStory(CardMenu);
export const BehindPage = menuStory(BehindPageMenu);

function NumberedMenu({
  label,
  bar,
  action,
  links,
  linkComponent,
  pathname,
}: SiteMenuProps) {
  return (
    <MenuScreen label={label} bar={bar} action={action} className="gap-2 p-3.5">
      <SiteHeaderLinks
        {...{ links, linkComponent, pathname }}
        className="flex flex-1 items-center rounded-xl border px-5 text-2xl"
      >
        {(link, index) => `${index + 1}. ${link.label}`}
      </SiteHeaderLinks>
    </MenuScreen>
  );
}

/** A site's own menu, in the package's full-screen frame. */
export const YourOwn = menuStory(NumberedMenu);
