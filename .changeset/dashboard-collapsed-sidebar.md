---
'@pixpilot/shadcn-dashboard': minor
---

The desktop sidebar has a button at the top that shrinks it to icons. Hovering an icon shows its label; groups and items with nested pages open a panel to the right, and the user menu becomes the avatar. The logo stays visible, and the browser remembers the choice.

`Dashboard` accepts `isSidebarCollapsed`, `defaultSidebarCollapsed`, `onSidebarCollapsedChange` and `sidebarStorageKey`, and `useDashboard` returns the state. Custom sidebar content can use `useIsInCollapsedSidebar` to fit the narrow sidebar.
