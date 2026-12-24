import type { ComponentMeta } from '@internal/mcp';
import type { SiteShellProps } from '../../components/SiteShell';
import { defineProps } from '@internal/mcp';

type SiteShellPropName = keyof SiteShellProps;

export const meta: ComponentMeta<SiteShellPropName> = {
  name: 'SiteShell',
  category: 'Layout',
  description:
    'Around every public page (home, pricing, sign-in, 404): one ruled column with the header, the page and the footer, in dark or light. Start here.',
  props: defineProps<SiteShellPropName>({
    children: {
      description: "The page's <main>. It fills the screen when it is short.",
      type: 'React.ReactNode',
      required: true,
    },
    header: {
      description: 'Usually your own client component around SiteHeader.',
      type: 'React.ReactNode',
    },
    footer: {
      description: 'Usually a SiteFooter.',
      type: 'React.ReactNode',
    },
    mode: {
      description:
        "Always dark or always light, also in the server's HTML. Not set: follows the app's theme, dark under a .dark class, else light.",
      type: "'dark' | 'light'",
      values: ['dark', 'light'],
    },
  }),
  examples: [
    {
      title: 'Styles, once in the app',
      description: 'Needs Tailwind CSS v4 with your shadcn theme.',
      code: `@import 'tailwindcss';
@import '@pixpilot/shadcn-site/theme.css';

/* The path from this file to the package. */
@source '../../node_modules/@pixpilot/shadcn-site/dist';`,
    },
    {
      title: 'Home page (Next.js server component)',
      code: `<SiteShell
  header={<Header />}
  footer={
    <SiteFooter
      logo={<Logo />}
      name="Acme"
      links={[{ href: '/privacy', label: 'Privacy' }]}
      linkComponent={Link}
    />
  }
>
  <main className={sectionsClassName}>
    <SiteHero title="One line about Acme." text="And a second." picture={<Picture />}>
      <Link href="/login" className={mainButtonClassName}>Get started</Link>
    </SiteHero>
    <SectionHead id="how" tag="How it works" title="Three steps" />
    <CellRow as="ol">
      {steps.map((step, index) => (
        <li key={step.title} className="min-[921px]:pt-9">
          <NumberCircle>{index + 1}</NumberCircle>
          <h3 className={h3ClassName}>{step.title}</h3>
          <p className="text-muted-foreground">{step.text}</p>
        </li>
      ))}
    </CellRow>
    <SectionGap />
    <SplitRow head={<SectionTag>Questions</SectionTag>}>
      <QuestionList items={questions} firstOpen />
    </SplitRow>
    <ClosingBoard
      title="Ready?"
      link={{ href: '/login', label: 'Get started' }}
      linkComponent={Link}
    />
  </main>
</SiteShell>`,
    },
    {
      title: 'Always dark, with next-themes',
      description:
        'mode colours the page; forcedTheme its menus, dialogs and theme-dependent classes.',
      code: `<html lang="en" data-site-page="" suppressHydrationWarning>
  <body>
    <ThemeProvider attribute="class" forcedTheme="dark">
      <SiteShell mode="dark" header={<Header />}>{children}</SiteShell>
    </ThemeProvider>
  </body>
</html>`,
    },
  ],
  notes: [
    'Every part except SiteHeader works in a server component. The package has no router, words, logo or pictures: pass them in.',
    'Menus and dialogs open outside the page, so also put data-site-page on <html>. It makes links to a part of the same page glide there too.',
    'When only some pages are public, as beside a dashboard, set data-site-page and forcedTheme by the current path.',
    "Pictures: draw with currentColor or the theme's variables, never a fixed colour, so one drawing works in dark and light.",
  ],
  related: [
    'SiteHeader',
    'SiteFooter',
    'SiteHero',
    'PageTop',
    'CentredBoard',
    'ClassNames',
  ],
  keywords: [
    'site',
    'landing page',
    'marketing',
    'public page',
    'home page',
    'layout',
    'shell',
    'theme',
    'dark mode',
    'setup',
    'install',
  ],
};
