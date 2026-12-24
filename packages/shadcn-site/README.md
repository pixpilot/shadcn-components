# @pixpilot/shadcn-site

The layout of an app's public pages (home, pricing, questions, sign-in and the rest): one ruled column, dots, cells, a header and a footer, in dark or light. Your app brings the words, links, logo and pictures.

It imports no router and no app code. Everything except `SiteHeader` works in a server component.

## Install

```bash
pnpm add @pixpilot/shadcn-site
```

Peers: `react` and `react-dom` 18 or 19. ES modules only. Styling needs Tailwind CSS v4 with your shadcn theme:

```css
@import 'tailwindcss';
@import '@pixpilot/shadcn-site/theme.css';

/* The path from this file to the package. */
@source '../../node_modules/@pixpilot/shadcn-site/dist';
```

**Fonts** are yours: set `--font-sans` and `--font-mono` in your theme. The look is drawn for [Geist](https://vercel.com/font).

## Exports

| Export                                                         | What it is                                                                                     |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `SiteShell`                                                    | The page with the ruled frame. Takes `header`, `footer`, `children` (your `<main>`) and `mode` |
| `SiteHeader`                                                   | Logo, name, links, an `account` slot, and a menu under 1160 px. Client component               |
| `SiteFooter`                                                   | Logo, name, links                                                                              |
| `SiteHero`                                                     | Title and text on the left, your `picture` on the right, `children` below for an action        |
| `PageTop`                                                      | A page's title and first words, with an optional `aside` on dots                               |
| `SectionHead`, `SectionTag`                                    | A section's title, and the small pill above it                                                 |
| `CellRow`                                                      | Two or three cells side by side; `as="ol"` for steps                                           |
| `SplitRow`                                                     | What a section is about on the left, its content on the right                                  |
| `NumberCircle`, `SectionGap`                                   | A step's number, an empty strip between sections                                               |
| `SmallCells`                                                   | Small cells, five a row, each an icon and a name                                               |
| `QuestionList`                                                 | Questions that open without JavaScript                                                         |
| `ClosingRow`, `ClosingBoard`                                   | A page's last line and button: in a row, or large and centred for the home page                |
| `DottedBoard`, `CentredBoard`, `RuledFrame`                    | Dots, one thing in the middle, the frame alone                                                 |
| `h1ClassName`, `h2ClassName`, `h3ClassName`                    | Type, for your own parts                                                                       |
| `buttonClassName`, `mainButtonClassName`, `textLinkClassName`  | The quiet button, the filled one, a link in a sentence                                         |
| `sectionsClassName`, `sidePadding`, `dotsClassName`            | Hairlines between a `<main>`'s sections, the space beside words, the dots                      |
| `SiteLink`, `SiteQuestion`, `SiteLinkComponent`, `<Part>Props` | Types: `{ href, label }`, `{ question, answer }`, what draws a link, each part's props         |
| `@pixpilot/shadcn-site/theme.css`                              | The dark and light colours                                                                     |

## A whole page

The header needs the current path and your router's link, so wrap it in a small client component of your own. With Next.js:

```tsx
// site/Header.tsx
'use client';

import { SiteHeader } from '@pixpilot/shadcn-site';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AccountLinks } from './AccountLinks';
import { headerLinks } from './links';
import { Logo } from './Logo';

export function Header() {
  return (
    <SiteHeader
      logo={<Logo />}
      name="Acme"
      links={headerLinks}
      account={<AccountLinks />}
      pathname={usePathname()}
      linkComponent={Link}
    />
  );
}
```

The page itself stays a server component:

```tsx
// app/page.tsx
import {
  CellRow,
  ClosingBoard,
  h3ClassName,
  mainButtonClassName,
  NumberCircle,
  QuestionList,
  SectionGap,
  SectionHead,
  sectionsClassName,
  SectionTag,
  SiteFooter,
  SiteHero,
  SiteShell,
  SplitRow,
} from '@pixpilot/shadcn-site';
import Link from 'next/link';

export default function HomePage() {
  return (
    <SiteShell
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
          <Link href="/login" className={mainButtonClassName}>
            Get started
          </Link>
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
    </SiteShell>
  );
}
```

A short page, such as signing in or a 404, has one thing in the middle and fills the screen:

```tsx
<main className="grid">
  <CentredBoard>…</CentredBoard>
</main>
```

- **Links** are plain `<a>` until you pass `linkComponent`, to the header, the footer and the closing parts.
- **Header links:** about eight short ones fit on one line. On a phone, hide all but one of your `account` links.
- **Words for screen readers** (`Main`, `Menu`, `Footer`) are props: `navigationLabel` and `menuLabel`.

## Dark and light

| `mode` on `SiteShell` | The page                                                         |
| --------------------- | ---------------------------------------------------------------- |
| not set               | Follows your app's theme: dark under a `.dark` class, else light |
| `'dark'`, `'light'`   | Always that one, also in the server's HTML                       |

Menus and dialogs open outside the page's own element, so mark `<html>` too, with `data-site-page`. With [`next-themes`](https://github.com/pacocoursey/next-themes), when every page is public:

```tsx
// app/layout.tsx: follows the visitor
<html lang="en" data-site-page="" data-scroll-behavior="smooth" suppressHydrationWarning>
  <body>
    <ThemeProvider attribute="class">{children}</ThemeProvider>
  </body>
</html>
```

For always dark, add `forcedTheme="dark"` to `ThemeProvider` and `mode="dark"` to `SiteShell`. Use both: `mode` colours the page, `forcedTheme` its menus, dialogs and `dark:` classes.

When only some pages are public, as beside a dashboard, set both by the address:

```tsx
'use client';

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const isSite = isPublicPath(usePathname());

  useEffect(() => {
    document.documentElement.toggleAttribute('data-site-page', isSite);
  }, [isSite]);

  return (
    <ThemeProvider attribute="class" {...(isSite && { forcedTheme: 'dark' })}>
      {children}
    </ThemeProvider>
  );
}
```

`data-site-page` also makes a link to a part of the same page glide there, unless the visitor asked for less motion.

### Colours for your own parts

- Use your theme's names (`bg-background`, `text-muted-foreground`, `border-input`…). `theme.css` gives them this look's values on these pages only.
- Five more: `--site-title`, `--site-number`, `--site-dots`, `--site-stripe` and `--site-button-hover`. In Tailwind: `text-(--site-title)`.
- **Pictures:** draw lines with `currentColor` or these variables, never a fixed colour, so one drawing works in both.

## MCP server

The package ships a local stdio MCP server, so coding assistants can look up the parts, their props and examples:

```json
{
  "mcpServers": {
    "shadcn-site": {
      "command": "npx",
      "args": ["-y", "@pixpilot/shadcn-site"]
    }
  }
}
```

Tools: `list_components`, `search_components`, `get_component_details`. Metadata lives in `src/mcp/<component>/mcp.ts`; run `pnpm run mcp:generate` after changing it.

## License

All rights reserved: only Pixpilot's own apps may use this package. See [LICENSE](LICENSE).
