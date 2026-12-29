# `@pixpilot/shadcn-site`: pricing parts and the first design

Status: todo · Depends on: [shadcn-site](shadcn-site.md).

**Docs:** [shadcn-site](../../packages/shadcn-site/README.md), [pricing designs](../../designs/pricing/README.md)

## Goal

A public pricing page in this package's look, from plain props. This task sets the props every design shares and builds the plainest one, [1 Ruled cells](../../designs/pricing/01-ruled-cells.html), so the others only change how it is drawn.

## Design

```mermaid
flowchart LR
    APP["App or billing package<br/>plans, prices, links"] -->|plain props| DESIGN{"Any design<br/>same props"}
    DESIGN --> PARTS["Shared parts<br/>words, controls, states"]
    DESIGN --> LOOK["Its own drawing"]
```

- **Plain props, no billing import:** this package is public. Whoever uses it hands over finished words: prices already formatted, periods and currencies named, links built.

```ts
interface SitePricingItem {
  id: string;
  name: string;
  text?: string;
  badge?: string; // the seller's own label, such as "Recommended"
  highlighted?: boolean;
  price: string; // "£12"
  priceNote?: string; // "a month", "No card needed"
  lines: string[]; // what it gives, the most important first
  footnote?: string;
  action: { label: string } & (
    { href: string } | { onClick: () => void; pending?: boolean }
  );
}

interface SitePricingProps {
  status: 'loading' | 'failed' | 'empty' | 'ready';
  onRetry?: () => void;
  plans: SitePricingItem[];
  packs: SitePricingItem[];
  period?: SitePricingChoice; // { options: { id, label }[], value, onChange }
  currency?: SitePricingChoice;
  comparison?: SitePricingComparison; // groups of features, a value for each plan
  plansFooter?: ReactNode; // the place for pre-contract information
  fitIds?: readonly string[]; // what the calculator picked, see site-plan-calculator
  labels?: Partial<SitePricingLabels>; // every fixed word, with an English default
  linkComponent?: SiteLinkComponent;
}
```

- **Shared parts, used by every design:** the words of one plan or pack, the period and currency controls, the section heading, the comparison table, the credit cost table, and the loading, failed and empty states. A design only draws the boxes around them.
- **What the pictures fake or leave out, and must work here:**
  - 1, 2, 3, 4 and more plans or packs: never an empty two thirds, never a cell alone on a line.
  - Only plans, or only packs: the currency control moves to the packs.
  - One period or one currency: no control. More than two periods too, not just monthly and yearly.
  - Long names, long prices (`CHF 1,250.50`), no text, many lines.
  - The comparison table on a phone.
- **"Recommended", never "Most popular"** as an example or default: only true things on a public page.
- **The unit is the app's:** the pictures say "seconds of video"; here that is just one of the `lines`.
- **Text is 16 px or more;** dark and light through `theme.css`.
- **What needs the browser is a client part** (the controls and a design that takes functions); the plain parts stay server components.
- Stories with sample data, MCP entries, README rows and a whole pricing page as an example. Changeset: `minor`.

**An early version to learn from:** one of our apps already draws design 14 by itself, with real prices (the owner's planner names it). Its cell layout, column rule and data shape were tried live; it moves to this package once released.

## Done when

- [ ] `unit` Each `status` shows its own content; `failed` calls `onRetry`.
- [ ] `unit` The controls show only when there is a choice, and report the choice.
- [ ] `unit` An `href` draws a link with `linkComponent`; an `onClick` draws a button, disabled while `pending`.
- [ ] `live` Design 1 in Storybook, dark and light, at 1440, 1000 and 390 px, with 1, 2, 3, 4 and 5 plans: matches its picture, nothing scrolls sideways.
- [ ] `live` By keyboard alone: controls, buttons and the comparison table; the focus ring shows.
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
