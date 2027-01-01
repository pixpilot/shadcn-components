# `@pixpilot/shadcn-site`: phone menus that open over the page

Status: done, not released · Depends on: [shadcn-site](shadcn-site.md).

**Docs:** [shadcn-site](../../packages/shadcn-site/README.md#the-phone-menu)

Asked 2026-12-31 (user).

## Goal

On a phone the menu pushed the page down. It opens over the page now, and each site picks one of six looks or brings its own.

## Design

- **`menu` on `SiteHeader` takes a component,** not a name, so an app ships only the menu it uses and its own one works the same way.
- **The header does the shared work once** (`MenuDialog`, on `@radix-ui/react-dialog`): covering and dimming the page, scroll lock, focus, Escape, closing. A menu only draws.
- **It opens inside `SiteShell`'s element,** so it has the page's colours without `data-site-page`.
- **Default:** `FullScreenMenu` (user).
- **A site's own look stays in that site,** drawn in `MenuScreen`. DominoClip's dominoes are the first.

## Done when

- [x] `unit` Every menu, and one of your own, shows all links, the button and the account links, marks the current page, and closes with each close button and after a choice.
- [x] `unit` Another page or a window wide enough for the row closes it.
- [x] `live` In Storybook (Site/Phone menu) at 390 px, dark and light, and 844 × 390: all can be reached, nothing scrolls sideways.
- [x] `live` By touch and keyboard: a press beside the menu closes it, Tab stays inside, focus goes back to the button, a link to a part of the page lands there, also from a scrolled page; no movement when less motion is asked for.
- [x] Typecheck, lint and tests pass.
- [ ] `live` On a real iPhone and Android phone.
- [ ] Released (you).

## Open questions

- None.
