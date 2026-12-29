# `@pixpilot/shadcn-dashboard`: the app's own name in the corner

Status: todo · Depends on: none.

**Docs:** [shadcn-dashboard](../../packages/shadcn-dashboard/README.md)

Asked 2026-12-28 (user).

## Goal

An app shows its own name beside its logo, where every app now says "Dashboard".

## Design

- `Dashboard` gets a `title` prop (`string`), "Dashboard" when left out, so no app changes by itself.
- It is used in all three places [`Dashboard.tsx`](../../packages/shadcn-dashboard/src/components/Dashboard.tsx) writes the word: the sidebar, the top bar on a phone, and the title of the phone's menu.
- `Dashboard` passes its other props to a `div`, whose own `title` shows a tooltip: take ours out first.
- The label "Open dashboard menu" stays.
- Add the prop to the README and to `src/mcp/dashboard/mcp.ts`. Changeset: `minor`. It is below 1.0, so an app has to raise its range by hand.

## Done when

- [ ] `unit` With `title`, the sidebar, the top bar and the phone's menu show it, and no element has it as a tooltip.
- [ ] `unit` Without it, all three say "Dashboard".
- [ ] Typecheck, lint and tests pass.

## Open questions

- None.
