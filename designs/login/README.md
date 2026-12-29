# Sign-in page designs

[← Tasks](../../.ai/tasks/roadmap.md) · [`@pixpilot/shadcn-site`](../../packages/shadcn-site/README.md), whose look they use · [`@pixpilot/shadcn-auth`](../../packages/shadcn-auth/README.md), whose forms they show

Designs for an app's sign-in page, in the look of the [pricing designs](../pricing/README.md). Rule: **these files are pictures you can click, not code to copy.**

Open a file in a browser (double-click it). You can type an address, get "Check your email" and go back; nothing is sent. The grey bar on top is not part of the design: it jumps to a step, shows the page as now (Google and an email link), with an invitation line or with passwords, and turns it dark or light.

Each design is a box on a background:

| Design                                         | The box                                                                  | Behind it                                                                         | Forms    |
| ---------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------- | -------- |
| [1 Crosshairs](01-crosshairs.html)             | Thin lines, a small cross on each corner                                 | Even dots                                                                         | As now   |
| [3 Ruled rows](03-ruled-rows.html)             | None: one large line for each way to sign in, across the whole page      | Nothing                                                                           | New ones |
| [4 Dashes and rings](04-dashes-and-rings.html) | Every way side by side, dashed lines and rings between; no email step    | Nothing                                                                           | New ones |
| [5 Corner brackets](05-corner-brackets.html)   | A slightly lighter card with corner brackets                             | Even dots                                                                         | As now   |
| [6 Cut corner](06-cut-corner.html)             | One corner cut off, a striped triangle in its place                      | Nothing                                                                           | As now   |
| [11 Halo](11-halo.html)                        | Crosses                                                                  | Fine dots glow around the box and fade out                                        | As now   |
| [12 Long lines](12-long-lines.html)            | Crosses                                                                  | The box's lines go on to the edges of the page, dots beside it                    | As now   |
| [13 Graph paper](13-graph-paper.html)          | Plain                                                                    | Squared paper; a few squares hold dots or stripes                                 | As now   |
| [14 All cells](14-all-cells.html)              | Crosses; every line of the box is a cell, and a whole cell is the button | Even dots                                                                         | New ones |
| [15 Rising dots](15-rising-dots.html)          | Plain                                                                    | Printed dots grow into hills                                                      | As now   |
| [16 Moving dots](16-moving-dots.html)          | Crosses                                                                  | A slow wave runs through the dots, then rests; the dots around the mouse light up | As now   |
| [20 Dot shadow](20-dot-shadow.html)            | Plain                                                                    | The box's shadow, printed in dots                                                 | As now   |

**Page not found** has the background of 16 too, so a sign-in page and a missing page look alike: [picture](page-not-found.html). Its 404 is printed in the same dots, only larger, and there are no dots behind the words.

- **All twelve are kept** (2026-12-28, user) and become shared parts, dark and light: [backgrounds](../../.ai/tasks/site-backgrounds.md), [the box and nine designs](../../.ai/tasks/site-sign-in-looks.md), [the three with new forms](../../.ai/tasks/site-sign-in-forms.md). The missing numbers were dropped.
- **The first one used is 16.** Drawing one picture takes about 7 ms on a computer slowed down six times, and nothing is drawn while the dots rest (Chrome, 2026-12-28).
- **Dots and lines go behind the box, never inside it.**
- **Matching pairs:** 1 goes with pricing 14, 4 with 20, 5 with 11, 6 with 16.
- **They share** `shared.css` and `shared.js` here and `../pricing/shared.css`, and need the internet for their font only. The light look here only turns every colour around; the parts take theirs from `theme.css`.
