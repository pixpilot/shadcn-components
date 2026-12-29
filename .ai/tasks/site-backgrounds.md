# `@pixpilot/shadcn-site`: backgrounds

Status: todo · Depends on: [shadcn-site](shadcn-site.md).

**Docs:** [shadcn-site](../../packages/shadcn-site/README.md), [sign-in designs](../../designs/login/README.md)

Asked 2026-12-28 (user).

## Goal

The backgrounds of the sign-in designs become parts that any section of any public page can stand on, dark and light.

## Design

| Part (name is a proposal) | What it draws                                                      | Drawn in                                      |
| ------------------------- | ------------------------------------------------------------------ | --------------------------------------------- |
| `MovingDots`              | A slow wave through the dots, which light up around the mouse      | [16](../../designs/login/16-moving-dots.html) |
| `HaloDots`                | Fine dots, brightest around the middle and gone before the edges   | [11](../../designs/login/11-halo.html)        |
| `RisingDots`              | Dots that grow towards the bottom, in soft hills                   | [15](../../designs/login/15-rising-dots.html) |
| `GraphPaper`              | Squared paper; a few squares hold dots, stripes or a fill          | [13](../../designs/login/13-graph-paper.html) |
| `LongLines`               | The lines of the box on it go on to the edges, dots beside the box | [12](../../designs/login/12-long-lines.html)  |
| `DotShadow`               | A box's shadow, printed in dots                                    | [20](../../designs/login/20-dot-shadow.html)  |

- **Here, not in `@pixpilot/shadcn`:** these are the public pages' own look, not general components.
- **Used like [`DottedBoard`](../../packages/shadcn-site/src/components/DottedBoard.tsx):** `<MovingDots className>{children}</MovingDots>`, for a sign-in box, a page's top or a closing part. They know nothing about signing in. Even dots are `DottedBoard` itself.
- **They only decorate:** the drawing is `aria-hidden`, takes no clicks, and never makes the page scroll sideways.
- **One canvas part inside** draws `MovingDots`, `HaloDots` and `RisingDots`; each gives it only a dot's size at a place and time. Only this part is `'use client'`; before it runs, the even dots of `DottedBoard` show, so nothing jumps.
- **Colours** come from `theme.css` (`--site-dots`; likely a new, brighter one for the largest dots). A canvas can't read a CSS variable by itself, so it reads the computed colour, and draws again when the page turns dark or light.

### Words straight on the dots

Without a box, as on a [missing page](../../designs/login/page-not-found.html), dots behind words make them harder to read. So `MovingDots` takes two more things:

- **An area it keeps clear:** the dots fade out around an element of yours (proposal: a wrapper, `<ClearArea>`).
- **A few large letters printed in dots** (proposal: `print="404"`), in the page's own font, drawn again once the font has loaded. They are decoration; the page says the same in real words.

### Rules for `MovingDots`

Moving parts may tire people, distract them while they type, and use up a phone's battery, so:

- **It rests.** It moves for about 4 seconds, and while the mouse moves. At rest nothing is drawn. By itself it stops within 5 seconds, so it needs no pause button ([WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)).
- **Still from the start** for people who ask for less motion. On a touch screen the dots don't follow the finger.
- **At most 30 pictures a second,** at most 2 canvas pixels per screen pixel, and dots of the same shade drawn in one go. Off screen or in a hidden tab it draws nothing.

Each part gets a story, an MCP entry and a row in the README's table. Changeset: `minor`.

## Done when

- [ ] `unit` Every part renders on the server with its children, is hidden from screen readers and has no fixed colour.
- [ ] `unit` `MovingDots` asks for no more frames once it rests, starts again when the mouse moves, and never starts with reduced motion.
- [ ] `live` In Storybook, each part behind a box and behind a wide section, dark and light, at 1440 and 390 px; switching dark and light redraws it.
- [ ] `live` The missing page matches its picture, dark and light, at 1440 and 390 px, and no dot is behind its words.
- [ ] `live` `MovingDots` with the processor slowed down six times: a picture takes under 16 ms on average, and none is drawn at rest.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
