# `@pixpilot/shadcn-site`: five more pricing designs

Status: todo · Depends on: [site-pricing-parts](site-pricing-parts.md), [site-decorations](site-decorations.md).

**Docs:** [shadcn-site](../../packages/shadcn-site/README.md), [pricing designs](../../designs/pricing/README.md)

## Goal

An app changes its pricing page's look by changing one component name. Design 3 comes with the [calculator](site-plan-calculator.md).

## Design

| Design                                                              | What makes it different                                                                     | The one that stands out             |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------- |
| [11 Bracket cards](../../designs/pricing/11-bracket-cards.html)     | Separate cards, ticks before the lines, an arrow in the button; packs are one flat row each | Light card with `CornerBrackets`    |
| [14 Crosshairs](../../designs/pricing/14-crosshairs.html)           | Thin cells with `Crosshairs`                                                                | `FadingDots` behind its top         |
| [16 Cut corners](../../designs/pricing/16-cut-corners.html)         | `CutCorner` cards, a short line at the bottom left                                          | White edge, solid corner, full line |
| [20 Dashes and dots](../../designs/pricing/20-dashes-and-dots.html) | `DashedCells`                                                                               | A dot beside its name               |
| [23 Striped edge](../../designs/pricing/23-striped-edge.html)       | `StripedBand` on top of each cell                                                           | A solid band                        |

- **Same props as design 1** (`SitePricingProps`), nothing extra. A design that seems to need its own prop → solve it inside, or add the prop to all.
- **Only the boxes are new:** words, controls and states come from the shared parts.
- **One story that switches design** over the same data, so differences are easy to see. Changeset: `minor`.

## Done when

- [ ] `unit` One test runs over all designs: the same props give the same words, links, buttons and states.
- [ ] `live` Each design in Storybook, dark and light, at 1440 and 390 px, with 1, 3 and 4 plans: matches its picture, nothing scrolls sideways, text 16 px or more with contrast of at least 4.5:1.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
