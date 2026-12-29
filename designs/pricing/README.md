# Pricing page designs

[← Tasks](../../.ai/tasks/roadmap.md) · [`@pixpilot/shadcn-site`](../../packages/shadcn-site/README.md), whose look they use

Designs for an app's public pricing page: plans, credit packs, what a credit buys and the calculator. They use the look the home page has. Rule: **these files are pictures you can click, not code to copy.** The billing pages in the dashboard keep their own design.

Open a file in a browser (double-click it). Monthly and yearly, the currency and the sliders work; nothing is sent. The grey bar on top is not part of the design: it switches between three plans and one.

| Design                                        | Idea                                                                                           | Fits every app              |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------- |
| [1 Ruled cells](01-ruled-cells.html)          | Plans and packs in the home page's cells, side by side                                         | Yes                         |
| [2 One table](02-one-table.html)              | Everything in one table; on a phone you pick a plan and see its column                         | Yes, best with 2 to 4 plans |
| [3 Ask first](03-ask-first.html)              | Say how much you need, and the plan that fits turns white                                      | Yes, if it sells credits    |
| [4 Price list](04-price-list.html)            | One large line for each plan and pack, like a menu                                             | Yes, also with 1 plan       |
| [5 Timeline](05-timeline.html)                | Each plan is a bar as long as the video it makes; a marker shows which are long enough         | Made for video              |
| [6 Stacks](06-stacks.html)                    | Credits as a stack of sheets, drawn like the home page's layers; it opens under the mouse      | Yes, if it sells credits    |
| [7 Receipts](07-receipts.html)                | Plans are printed receipts, packs are tickets, and the calculator prints your own receipt      | Yes                         |
| [8 Giant price](08-giant-price.html)          | One plan at a time, its price as large as the page                                             | Yes, also with 1 plan       |
| [9 Dial](09-dial.html)                        | Turn a dial to what you need, and the plan that fits turns white                               | Yes, if it sells credits    |
| [10 Contact sheet](10-contact-sheet.html)     | One small picture for each video you could make; the only one with colour                      | Made for video              |
| [11 Bracket cards](11-bracket-cards.html)     | Separate cards with ticks; the recommended one is light, with corner brackets                  | Yes, also with 1 plan       |
| [12 Dark receipts](12-dark-receipts.html)     | Dark receipts with torn edges; tick a pack and the amount to pay today changes                 | Yes, if it sells credits    |
| [13 Framed cells](13-framed-cells.html)       | Design 1 in a frame: stripes down both sides, dots in the corners, a label on top of each plan | Yes                         |
| [14 Crosshairs](14-crosshairs.html)           | Thin cells with a small cross where the lines meet; dots fade out behind the recommended plan  | Yes                         |
| [15 Film strip](15-film-strip.html)           | The plans are frames on a strip of film, with its holes along the edges                        | Made for video              |
| [16 Cut corners](16-cut-corners.html)         | Cards with one corner cut off and a small striped triangle in its place                        | Yes                         |
| [17 Halftone](17-halftone.html)               | Printed dots rise above each plan: more credits, more dots                                     | Yes, if it sells credits    |
| [18 Ruler](18-ruler.html)                     | An editor's ruler on top, a marker over the recommended plan, stripes between the plans        | Yes, best for video         |
| [19 Corner marks](19-corner-marks.html)       | No boxes, only four small corners around each plan; brighter around the recommended one        | Yes                         |
| [20 Dashes and dots](20-dashes-and-dots.html) | Dashed lines with a small ring where they meet, and a white dot beside the recommended plan    | Yes                         |
| [21 Top line](21-top-line.html)               | One line above each plan and a small patch of dots beside its name                             | Yes                         |
| [22 Level bars](22-level-bars.html)           | Three small bars above each plan show its size, like a phone's signal                          | Yes, best with 3 plans      |
| [23 Striped edge](23-striped-edge.html)       | A thin striped band on top; solid white over the recommended plan                              | Yes                         |

- **Chosen (2026-12-28):** 1, 3, 11, 14, 16, 20 and 23, as components with the same props, so one can replace another. The calculator in 3 and the small decorations also become components of their own. Tasks: [decorations](../../.ai/tasks/site-decorations.md), [parts and design 1](../../.ai/tasks/site-pricing-parts.md), [the other five](../../.ai/tasks/site-pricing-designs.md), [calculator and design 3](../../.ai/tasks/site-plan-calculator.md).
- **Plans, prices and limits are samples** of a video app that sells credits. Black only; the components also need the light look.
- **They share** `shared.css` and `shared.js`, and need the internet for their font only. Design 10 also uses the pictures in `stills/`.
