# @pixpilot/shadcn-dashboard

## 0.3.0

### Minor Changes

- add responsive mobile menus and dashboard bar
- 029eaa8: Add `DashboardMobileBar`: a page puts its own content, such as its name and a switch, in the top bar of small screens, in place of "Dashboard".

### Patch Changes

- Updated dependencies
- Updated dependencies [9f79b31]
  - @pixpilot/shadcn-ui@3.24.2

## 0.2.1

### Patch Changes

- accept compatible UI kit versions across packages
- 02ddb56: Accept any compatible version of `@pixpilot/shadcn` and `@pixpilot/shadcn-ui` instead of one exact version, so an app installs a single copy of the UI kit. `@pixpilot/shadcn-ui` uses `@pixpilot/hash` 0.6, and `@pixpilot/shadcn` no longer lists it.
- Updated dependencies
- Updated dependencies
- Updated dependencies [02ddb56]
  - @pixpilot/shadcn@2.6.1
  - @pixpilot/shadcn-ui@3.24.1

## 0.2.0

### Minor Changes

- add collapsible sidebar
- add MCP registry and server for dashboard components
- 903de8f: The desktop sidebar has a button at the top that shrinks it to icons. Hovering an icon shows its label; groups and items with nested pages open a panel to the right, and the user menu becomes the avatar. The logo stays visible, and the browser remembers the choice.

  `Dashboard` accepts `isSidebarCollapsed`, `defaultSidebarCollapsed`, `onSidebarCollapsedChange` and `sidebarStorageKey`, and `useDashboard` returns the state. Custom sidebar content can use `useIsInCollapsedSidebar` to fit the narrow sidebar.

- aba7eb4: Add `DashboardUserMenu` with `DashboardUserMenuItem`, `DashboardUserMenuRow` and `DashboardUserMenuSeparator`: the user's name at the foot of the sidebar opens a panel above it that holds account items, the theme toggle and log out.

  `DashboardSidebarTop` now fills the sidebar and scrolls on its own, and `DashboardSidebarBottom` stays in view below it, on desktop and in the mobile sheet. The bottom section has a divider and less spacing above it.

  Add a stdio MCP server (`npx -y @pixpilot/shadcn-dashboard`) that lists, searches and documents the dashboard components for coding assistants.

  `DashboardNavigationButtons` accepts `DashboardItemGroup` entries: groups of items that open and close on click, and open by themselves when they hold the current page. Items can have a `description` as a second line. Code that reads `DashboardNavProps['items']` now has to handle groups.

### Patch Changes

- Updated dependencies
- Updated dependencies [aba7eb4]
  - @pixpilot/shadcn-ui@3.24.0

## 0.1.6

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies [7dd5e49]
  - @pixpilot/shadcn@2.6.0
  - @pixpilot/shadcn-ui@3.23.0

## 0.1.5

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies [6286729]
  - @pixpilot/shadcn@2.5.0
  - @pixpilot/shadcn-ui@3.22.0

## 0.1.4

### Patch Changes

- Updated dependencies
- Updated dependencies [3ffedf3]
  - @pixpilot/shadcn-ui@3.21.0

## 0.1.3

### Patch Changes

- Updated dependencies
- Updated dependencies [07c3105]
  - @pixpilot/shadcn-ui@3.20.1

## 0.1.2

### Patch Changes

- Updated dependencies
- Updated dependencies [d9bccdf]
- Updated dependencies [d9bccdf]
  - @pixpilot/shadcn-ui@3.20.0

## 0.1.1

### Patch Changes

- Updated dependencies
- Updated dependencies [9276091]
  - @pixpilot/shadcn-ui@3.19.0

## 0.1.0

### Minor Changes

- add core components and context for dashboard functionality
- f87d2a7: feat(dashboard): add the dashboard shell (sidebar, mobile sheet, header, main), navigation, logo, sidebar user, page header, page content and card components
