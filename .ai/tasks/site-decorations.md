# `@pixpilot/shadcn-site`: small decorations, each on its own

Status: todo · Depends on: [shadcn-site](shadcn-site.md).

**Docs:** [shadcn-site](../../packages/shadcn-site/README.md), [pricing designs](../../designs/pricing/README.md)

## Goal

The small decorations of the chosen pricing designs become parts any public page can use, on any box.

## Design

| Part (name is a proposal) | What it draws                                                             | Drawn in                                                 |
| ------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------- |
| `Crosshairs`              | A small cross on each corner of a box                                     | [14](../../designs/pricing/14-crosshairs.html)           |
| `CornerBrackets`          | Four brackets just outside a box                                          | [11](../../designs/pricing/11-bracket-cards.html), `.br` |
| `CutCorner`               | A box with one corner cut off and a striped triangle in its place         | [16](../../designs/pricing/16-cut-corners.html)          |
| `DashedCells`             | Cells with dashed lines and a ring where they meet                        | [20](../../designs/pricing/20-dashes-and-dots.html)      |
| `StripedBand`             | A thin striped band on a box's top edge; `solid` for the one that matters | [23](../../designs/pricing/23-striped-edge.html)         |
| `FadingDots`              | Fine dots that fade out downwards, behind a box's words                   | [14](../../designs/pricing/14-crosshairs.html), `.hot`   |

- **The designs are pictures, not code to copy:** take the sizes and proportions, write the parts anew.
- **Reuse first:** `dotsClassName`, `DottedBoard` and `StripedEdge` already draw dots and stripes. Extend them where one variable or prop is enough.
- **They only decorate:** `aria-hidden`, no pointer events, no words, no space of their own, and nothing about prices.
- **Dark and light:** every colour is a variable in `theme.css`, as in the rest of the package. The designs show black only; pick the light values by eye in Storybook. Likely new: `--site-mark` for crosses, brackets and rings (dark `#b5b5b5` to `#8a8a8a`).
- **On a phone** cells stand one under the other: rings and crosses must still sit on the lines, and nothing outside a box may make the page scroll sideways.
- Server components; no `'use client'`.
- Each gets a story, an MCP entry (`src/mcp/<component>/mcp.ts`) and a row in the README's table. Changeset: `minor`.

## Done when

- [ ] `unit` Every part renders on the server, is hidden from screen readers and has no fixed colour (the package's own tests cover new parts).
- [ ] `live` In Storybook, each part on a plain box and on a row of three cells, dark and light, at 1440 and 390 px: it matches its design, and nothing scrolls sideways.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
