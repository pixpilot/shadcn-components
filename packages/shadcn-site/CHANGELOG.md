# @pixpilot/shadcn-site

## 0.3.0

### Minor Changes

- add responsive mobile menus and dashboard bar
- 029eaa8: The phone menu opens over the page instead of pushing it down. It dims the page, keeps it from scrolling, and closes with its cross, Escape, a press beside it or a choice. `SiteHeader` takes `menu`: `FullScreenMenu` (what every app gets without it), `GridMenu`, `SheetMenu`, `DrawerMenu`, `CardMenu`, `BehindPageMenu`, or a component of your own, for which `MenuScreen` and `SiteHeaderLinks` are exported. Also new: `menuAction` for a button in the menu, `closeMenuLabel`, and `icon` and `group` on a `SiteLink`.

## 0.2.0

### Minor Changes

- c6f637a: Change the license from MIT to all rights reserved: only Pixpilot's own apps may use this package.

## 0.1.0

### Minor Changes

- add public page layout package with MCP server
- 460213e: Add `@pixpilot/shadcn-site`: the layout of an app's public pages, in dark and light. It has the ruled frame, header, footer, hero, section titles, rows of cells, questions and closing lines, plus `theme.css` with the colours. It imports no router; every part except the header works in a server component. An MCP server (`shadcn-site-mcp`) lets coding assistants look up the parts, their props and examples.
