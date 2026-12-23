# `@pixpilot/shadcn-site`: one look for every app's public pages

Status: todo · Depends on: none. Pull `main` first: it is behind the 0.2.0 release commit.

**Docs:** [shadcn-dashboard](../../packages/shadcn-dashboard/README.md), the model for this package; its own README is written here.

## Goal

A new public package holds the layout of an app's public pages: one ruled column, dots, cells, header and footer, in black or white. Each app brings only its words, pictures and animation.

## Design

```mermaid
flowchart TD
    APP["App<br/>words, links, logo, pictures"] -->|props and children| SHELL["SiteShell<br/>frame, dark or light"]
    SHELL --> HEADER["SiteHeader"]
    SHELL --> PAGE["The page<br/>built from the parts"]
    SHELL --> FOOTER["SiteFooter"]
    CSS["theme.css<br/>dark and light colours"] --> SHELL
```

- **It already exists, inside one app.** Move the code, don't redraw it. The owner's planner names the app; not found there → ask the owner. In its `apps/web/src/`: `site/` has the shell, header, footer, `class-names.ts` and `parts/`; `home/templates/exploded/ExplodedHome.tsx` has the hero, small cells and big closing line; `app/globals.css` has the colours. Read only: that app switches to the package in its own task.
- **Layout only.** No product words, routes, sign-in, prompt box, videos or the layers animation.

### Exports

| Export                                                    | What it is                                                                                         | From                        |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------- |
| `SiteShell`                                               | The page with the ruled frame. Takes `header`, `footer`, `children` (the page's `main`) and `mode` | `SiteShell`                 |
| `SiteHeader`                                              | Logo, name, links, a slot for the account links, and the menu on small screens                     | `SiteHeader`                |
| `SiteFooter`                                              | Logo, name, links                                                                                  | `SiteFooter`                |
| `SiteHero`                                                | Title and text on the left, the app's picture on the right, room for an action below               | `Top` in `ExplodedHome`     |
| `PageTop`, `SectionHead`, `SectionTag`                    | Titles of a page and of a section                                                                  | `parts/`                    |
| `CellRow`, `SplitRow`, `NumberCircle`, `SectionGap`       | Rows of cells, two-part row, step number, empty strip                                              | `parts/`, `Gap`             |
| `SmallCells`                                              | Small cells, five a row, each an icon and a name                                                   | `Changes` in `ExplodedHome` |
| `QuestionList`                                            | Questions that open without JavaScript                                                             | `parts/`                    |
| `ClosingRow`, `ClosingBoard`                              | A page's last line and button: in a row, or large and centred for the home page                    | `parts/`, `ExplodedHome`    |
| `DottedBoard`, `CentredBoard`, `RuledFrame`               | Dots, one thing in the middle, the frame                                                           | `parts/`                    |
| `h1ClassName`, `buttonClassName` and the rest of the file | Type and buttons, for an app's own parts                                                           | `class-names.ts`            |
| `SiteLink`, `SiteQuestion`                                | Types: `{ href, label }`, `{ question, answer }`                                                   | `links.ts`, `faq-data.ts`   |
| `@pixpilot/shadcn-site/theme.css`                         | Dark and light colours for `[data-site]` and `[data-site-page]`, and gliding to a part of a page   | `globals.css`               |

### Rules

- **No Next.js import.** Every part that draws links takes `linkComponent`, default `'a'`. The header also takes `pathname`, to mark the page someone is on.
- **Only `SiteHeader` is a client component.** The rest must work in a server component, so the index has no `'use client'`.
  - An app wraps the header in a small client component of its own, which reads the path and passes `Link`: a server component can't always pass a function to a client one.
- **No fixed words:** the few there are (`Menu`, `Main`, `Footer`, read by screen readers) are props with an English default.
- **`cn`** comes from `@pixpilot/shadcn`, listed as `workspace:^` so apps keep one copy of the UI kit ([why](pixpilot-package-updates.md#design)).
- **Fonts** come from the app (`--font-sans`, `--font-mono`; the look is drawn for Geist). Say so in the README.
- **`data-site-page` goes on `<html>`**, set by the app: menus and dialogs open outside the page's own element and would lose the look's colours. The README shows how with `next-themes`, both following the visitor and forced to dark.

### Dark and light

The source app is always black. Here an app chooses with `mode` on `SiteShell`:

| `mode`              | The pages                                                        |
| ------------------- | ---------------------------------------------------------------- |
| not set             | Follow the app's theme: dark under a `.dark` class, else light   |
| `'dark'`, `'light'` | Always that one, whatever the theme; right in the first HTML too |

- **Same layout in both.** Only colours change: no second set of parts.
- **Every colour is a variable in `theme.css`.** The layout has about 24 fixed ones today (`text-white`, `bg-black`, `#3d3d3d`…). Use the theme's own names where one fits (`background`, `foreground`, `primary`…); add `--site-title`, `--site-dots`, `--site-stripe` and `--site-button-hover` for the rest. No `dark:` classes and no fixed colour in a component.
- **Dark** keeps today's exact values. **Light** starts from these; tune them by eye in Storybook:

  | Colour                       | Dark                            | Light                           |
  | ---------------------------- | ------------------------------- | ------------------------------- |
  | Page, titles                 | `#000000`, `#ffffff`            | `#ffffff`, `#000000`            |
  | Text, quiet text             | `#ededed`, `#a8a8a8`            | `#1f1f1f`, `#5c5c5c`            |
  | Hairlines, button lines      | `#2b2b2b`, `#4a4a4a`            | `#e2e2e2`, `#b5b5b5`            |
  | Main button, its text, hover | `#ffffff`, `#000000`, `#d6d6d6` | `#000000`, `#ffffff`, `#333333` |
  | Dots, stripes                | `#3d3d3d`, `#161616`            | `#cfcfcf`, `#ececec`            |
  | Cards, focus ring            | `#0b0b0b`, `#bdbdbd`            | `#fafafa`, `#555555`            |

- **Pictures are the app's:** the README says to draw lines with `currentColor` or these variables, so one drawing works in both.

### Making the package

- Copy the setup of `packages/shadcn-dashboard` (package.json, tsdown, vitest, eslint, tsconfig), without its MCP server. Public, version `0.0.0`, so the first release is 0.1.0.
- **`theme.css` must be in the published package:** copy it to `dist` in the build and add it to `exports` in both places (the source ones and `publishConfig`). List it in `sideEffects`, or bundlers may drop it.
- README: install, the Tailwind `@source` line, `theme.css`, the exports table and one whole page as an example. Add the package to the list in the root [README](../../README.md).
- Changeset: `minor`.

**Not in this task:** a theme button (the app brings its own), an MCP server, and changes to any app.

## Done when

- [ ] `unit` The header marks the current page; its menu opens, closes with Escape and closes after a choice.
- [ ] `unit` Links use `linkComponent` when given, `<a>` when not.
- [ ] `unit` Every part except the header renders to a string on the server, and its built file has no `'use client'`; the header's has it.
- [ ] `integ` `pnpm pack` holds `dist/theme.css`, and both `@pixpilot/shadcn-site` and `@pixpilot/shadcn-site/theme.css` resolve from the packed file in an empty project.
- [ ] `unit` No component file has a fixed colour (`#…`, `white`, `black`) or a `dark:` class.
- [ ] `unit` Without `mode`, `SiteShell` sets no theme class; with it, the class is in the server's HTML.
- [ ] `live` Storybook has a full home page and a short page (one thing in the middle) with sample words. In dark, at 1440, 1000 and 390 px, they match the source app's home page in frame, stripes, dots, cells and type; nothing scrolls sideways.
- [ ] `live` The same pages in light: text is easy to read (contrast at least 4.5:1), hairlines, dots and stripes are seen but quiet. `mode="dark"` stays black in a light Storybook, and the other way round.
- [ ] `live` By keyboard alone: every link, the menu and the questions work, and the focus ring shows in dark and in light.
- [ ] Typecheck and tests pass.
- [ ] Released on npm (the owner commits and releases). Stackforge's task needs this.

## Open questions

- None. Public, layout only, dark and light (decided 2026-12-23).
