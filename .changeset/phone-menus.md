---
'@pixpilot/shadcn-site': minor
---

The phone menu opens over the page instead of pushing it down. It dims the page, keeps it from scrolling, and closes with its cross, Escape, a press beside it or a choice. `SiteHeader` takes `menu`: `FullScreenMenu` (what every app gets without it), `GridMenu`, `SheetMenu`, `DrawerMenu`, `CardMenu`, `BehindPageMenu`, or a component of your own, for which `MenuScreen` and `SiteHeaderLinks` are exported. Also new: `menuAction` for a button in the menu, `closeMenuLabel`, and `icon` and `group` on a `SiteLink`.
