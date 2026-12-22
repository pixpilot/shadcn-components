---
'@pixpilot/shadcn-dashboard': minor
---

Add `DashboardUserMenu` with `DashboardUserMenuItem`, `DashboardUserMenuRow` and `DashboardUserMenuSeparator`: the user's name at the foot of the sidebar opens a panel above it that holds account items, the theme toggle and log out.

`DashboardSidebarTop` now fills the sidebar and scrolls on its own, and `DashboardSidebarBottom` stays in view below it, on desktop and in the mobile sheet. The bottom section has a divider and less spacing above it.

Add a stdio MCP server (`npx -y @pixpilot/shadcn-dashboard`) that lists, searches and documents the dashboard components for coding assistants.

`DashboardNavigationButtons` accepts `DashboardItemGroup` entries: groups of items that open and close on click, and open by themselves when they hold the current page. Items can have a `description` as a second line. Code that reads `DashboardNavProps['items']` now has to handle groups.
