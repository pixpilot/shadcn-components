# `@pixpilot/shadcn-site`: the header comes back when you scroll up

Status: todo · Depends on: [shadcn-site](shadcn-site.md).

**Docs:** [shadcn-site](../../packages/shadcn-site/README.md)

## Goal

On a phone, the header slides away while someone scrolls down, so the page has the whole screen, and slides back as soon as they scroll up. Today it stays at the top of the page, and the menu is a long way back. Every app gets it with the new version, without changing anything.

## Design

```mermaid
stateDiagram-v2
    [*] --> Shown
    Shown --> Hidden: scrolls down, past the header
    Hidden --> Shown: scrolls up a little
    Hidden --> Shown: back at the top
    Hidden --> Shown: keyboard focus enters the header
    note right of Shown: Stays while its menu is open
```

- **Where:** under 921 px, where the pages become one column. Wider screens keep today's header: pages there may have their own menu that stays in view at the top, and the header would cover it.
- **How:** `position: sticky` at the top, moved out with `transform`, about 200 ms. Nothing in the page moves, and the server's HTML is the shown header. `SiteShell` uses `overflow-x-clip`, so sticky works.
- **When:**
  - Within its own height of the top of the page, always shown.
  - Hide or show only after about 8 px in one direction, so a trembling finger doesn't make it flicker.
  - Ignore the bounce past the top and the bottom on iPhones; it reads as a scroll the other way.
- **Never hidden:** while the menu is open, or while keyboard focus is inside it.
- **The open menu** covers the page and brings its own copy of the header ([site-phone-menus](site-phone-menus.md)), outside the moving one, so the `transform` doesn't touch it. It already scrolls inside itself on a small or sideways phone.
- **Links to a part of the same page:** gliding up shows the header, which would cover the title it lands on. Set `scroll-padding-top` for `:root[data-site-page]` in `theme.css`, the header's height, under 921 px only. It also keeps a focused link from ending up behind the header.
- **Look:** the page's own background, not see-through, with its hairline. Above the page's parts, below dialogs and menus.
- **Less motion asked for:** it appears and disappears without sliding.
- **The code:** a small hook in the package (`useHiddenOnScroll`), with a passive scroll listener that changes state only when the answer changes. No library and no prop: every app's header works the same until one needs otherwise.
- README: a line under Exports. Changeset: `minor`, saying that the header now stays with the reader on phones.

## Done when

- [ ] `unit` Down hides, up shows; near the top, with the menu open and with focus inside it is shown; a move of a few pixels and a bounce past either end change nothing.
- [ ] `unit` The server's HTML has the header shown (the package's server test).
- [ ] `live` The long page in Storybook at 390 and 800 px, dark and light, by touch: slides away and back, no jump in the page, nothing scrolls sideways.
- [ ] `live` A link to a part higher up the page lands with its title visible under the header.
- [ ] `live` Every phone menu still opens and closes from a header that came back half way down a page; `BehindPageMenu` shows that part of the page.
- [ ] `live` By keyboard: Shift+Tab back into the hidden header shows it.
- [ ] `live` At 921 px and wider nothing changed.
- [ ] Typecheck, lint and tests pass; released.

## Open questions

- None. Hide on the way down, show on the way up (decided 2026-12-28).
