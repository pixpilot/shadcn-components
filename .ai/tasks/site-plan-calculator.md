# `@pixpilot/shadcn-site`: the plan calculator and design 3

Status: todo · Depends on: [site-pricing-parts](site-pricing-parts.md), and `calculatePlanFit` released in `@pixpilot/credit-usage-calculator` (task `plan-fit` in the credit-calculator repo).

**Docs:** [shadcn-site](../../packages/shadcn-site/README.md), [pricing designs](../../designs/pricing/README.md)

## Goal

Someone says how much they want to make, and sees which plan, and packs, are enough. It works alone and beside every pricing design. [3 Ask first](../../designs/pricing/03-ask-first.html) puts it at the top of the page.

## Design

```mermaid
flowchart LR
    SLIDERS["Sliders<br/>how much of each thing"] -->|amounts| CREDITS["Credits needed"]
    CREDITS -->|calculatePlanFit| FIT["Plan and packs that fit"]
    FIT -->|answer| CARD["What fits: price, what is left over"]
    FIT -->|fitIds| DESIGN["Any design<br/>lights them up"]
```

- **No sums here:** credits from `calculateCreditUsage`, the pick from `calculatePlanFit`, both in `@pixpilot/credit-usage-calculator`.
- **`usePlanFit`** (hook, client) holds the amounts and gives the credits needed, the fit and `fitIds`. The page passes `fitIds` to its design, so the calculator and the design never import each other.
- **`PlanCalculator`** draws the sliders and the credits needed; **`PlanFitCard`** draws the answer. Use either alone.
- **Each slider is the app's:** label, unit cost, step, top value, and `formatValue` (`100` → "1 min 40 sec").
- **Prices for the sums** are numbers in the smallest unit of the shown currency; the words come from the caller's `formatPrice`.
- **In every design `fitIds` wins over `highlighted`:** while the calculator is on the page, only what fits stands out, and the badge stays.
- **Design 3** is the calculator large on top, the plans and packs under it, with the ones that fit turned light.
- The answer is announced politely to screen readers, not on every step of a drag; colours change without movement when less motion is asked for.
- Nothing to sell yet, or nothing big enough: say so in words, no empty card. Changeset: `minor`.

## Done when

- [ ] `unit` Moving a slider changes the credits, the answer and `fitIds`.
- [ ] `unit` Every design lights up `fitIds`, plans and packs.
- [ ] `unit` With no plans, only packs; with no packs, only plans; with neither, a sentence.
- [ ] `live` Design 3, and the calculator beside design 14, in Storybook: by mouse, by keyboard and by touch at 390 px, dark and light.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None here. Which plan "fits" is asked in the `plan-fit` task of the credit-calculator repo.
