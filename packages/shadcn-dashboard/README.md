# @pixpilot/shadcn-dashboard

Responsive dashboard shell built with shadcn/ui: a sidebar on desktop, a sheet on mobile, a header and a main area, plus the page building blocks that sit inside it.

The package never imports host code. Routes, router, brand logo, user and sign-out are passed in.

## Install

```bash
pnpm add @pixpilot/shadcn-dashboard
```

Peers: `react` and `react-dom` 18 or 19. Styling needs Tailwind CSS v4 with your shadcn theme tokens; the header uses `@container` queries.

## Exports

| Export                                                                        | Purpose                                                                  |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `Dashboard`                                                                   | Root. Holds sidebar state; takes an optional `logo`.                     |
| `DashboardSidebar`, `DashboardSidebarTop`, `DashboardSidebarBottom`           | Sidebar on desktop, sheet on mobile. Closes the sheet after a nav click. |
| `DashboardContent`, `DashboardHeader`, `DashboardMain`                        | Right-hand column.                                                       |
| `DashboardMobileBar`                                                          | A page's own content in the top bar of small screens.                    |
| `DashboardNavigationButtons`, `DashboardItem`                                 | Nav list with nested items. Mark root items `exact`.                     |
| `DashboardLogo`                                                               | Round icon button for the logo. Route from `onClick`.                    |
| `DashboardUserMenu`                                                           | The user's name as a button; opens a panel above it with your items.     |
| `DashboardUserMenuItem`, `DashboardUserMenuRow`, `DashboardUserMenuSeparator` | Action, labelled control and divider for that panel.                     |
| `DashboardSidebarUser`                                                        | Avatar, name, subtitle and an actions row that is always shown.          |
| `DashboardPageContent`, `DashboardPageHeader`, `DashboardCard`                | Page width, page header, section card.                                   |
| `DashboardProvider`, `useDashboard`                                           | Sidebar state, for custom pieces.                                        |
| `useIsInCollapsedSidebar`                                                     | Whether custom content sits in the icons-only sidebar.                   |
| `getInitials`                                                                 | Avatar initials helper.                                                  |

## Usage

```tsx
import {
  Dashboard,
  DashboardCard,
  DashboardContent,
  DashboardLogo,
  DashboardMain,
  DashboardNavigationButtons,
  DashboardPageContent,
  DashboardPageHeader,
  DashboardSidebar,
  DashboardSidebarBottom,
  DashboardSidebarTop,
  DashboardUserMenu,
  DashboardUserMenuItem,
  DashboardUserMenuRow,
  DashboardUserMenuSeparator,
} from '@pixpilot/shadcn-dashboard';

<Dashboard
  logo={
    <DashboardLogo onClick={() => router.push('/dashboard')}>
      <Logo />
    </DashboardLogo>
  }
>
  <DashboardSidebar>
    <DashboardSidebarTop>
      <DashboardNavigationButtons
        items={items}
        pathname={pathname}
        onItemClick={(item) => router.push(item.href)}
      />
    </DashboardSidebarTop>
    <DashboardSidebarBottom>
      <DashboardUserMenu name={user.name} subtitle="Admin">
        <DashboardUserMenuItem onClick={() => router.push('/dashboard/api-keys')}>
          <KeyRound /> API keys
        </DashboardUserMenuItem>
        <DashboardUserMenuRow label="Theme">
          <ThemeModeSwitchInside size="sm" value={theme} onChange={setTheme} />
        </DashboardUserMenuRow>
        <DashboardUserMenuSeparator />
        <DashboardUserMenuItem variant="destructive" onClick={signOut}>
          <LogOut /> Log out
        </DashboardUserMenuItem>
      </DashboardUserMenu>
    </DashboardSidebarBottom>
  </DashboardSidebar>

  <DashboardContent>
    <DashboardMain>
      <DashboardPageContent>
        <DashboardPageHeader title="Jobs" />
        <DashboardCard title="Recent">…</DashboardCard>
      </DashboardPageContent>
    </DashboardMain>
  </DashboardContent>
</Dashboard>;
```

### Sidebar and user menu

- `DashboardSidebarTop` scrolls on its own when its items do not fit; `DashboardSidebarBottom` stays in view.
- `DashboardUserMenu` takes any children. An existing `<DashboardNavigationButtons location="bottom" />` can move inside it unchanged.
- `DashboardUserMenuItem`, nav items and links close the menu, and the sidebar sheet on mobile. Controls in a `DashboardUserMenuRow` leave it open.
- Use `<DashboardUserMenuItem asChild><Link href="…">…</Link></DashboardUserMenuItem>` for real links.

### Collapsed sidebar

The button at the top of the desktop sidebar shrinks it to icons:

- Hovering or focusing an icon shows its label.
- An item navigates on click. A group, or an item with `children`, opens a panel to the right with its entries.
- The user menu becomes the avatar. The mobile sheet always shows labels.

Give every top-level item and group an `icon`; without one, the first letter of its label shows.

The `logo` stays visible above the icons.

The browser remembers the user's choice in `localStorage`, under `sidebarStorageKey`; give each dashboard its own key if one site has several. `defaultSidebarCollapsed` sets the state before the first choice. Server-rendered pages show that default until they hydrate.

To store the state yourself, e.g. per account, control it:

```tsx
<Dashboard isSidebarCollapsed={isCollapsed} onSidebarCollapsedChange={setIsCollapsed}>
```

Custom sidebar content can adapt with `useIsInCollapsedSidebar()`.

### Top bar on small screens

Below the `md` breakpoint the sidebar becomes a sheet, opened from a bar that says "Dashboard". A page puts its own content there, from anywhere inside `Dashboard`:

```tsx
<DashboardMobileBar>
  <p className="min-w-0 flex-1 truncate text-sm font-medium">{video.name}</p>
  <ViewSwitch />
</DashboardMobileBar>
```

The content is laid out in a row. The title is back once the page is gone. Larger screens have no such bar, so show the same content in the page there, e.g. in a `hidden md:flex` line.

### Navigation items

```ts
const items: DashboardItem[] = [
  { href: '/dashboard', label: 'Home', icon: <Home />, exact: true },
  { href: '/dashboard/jobs', label: 'Jobs', icon: <Briefcase />, location: 'top' },
  { href: '/dashboard/settings', label: 'Settings', icon: <Cog />, location: 'bottom' },
];
```

- An item is active on its own route and every route beneath it. Set `exact` on a root item so it is not active everywhere.
- `location` lets you render the same list twice, once per sidebar section, with `<DashboardNavigationButtons location="top" />`.
- `children` nests items that show only while the parent is active.
- `description` adds a muted second line.

To group items under a heading that opens and closes on click, pass a `DashboardItemGroup`, which has `items` instead of an `href`:

```ts
const items: (DashboardItem | DashboardItemGroup)[] = [
  { href: '/dashboard', label: 'Home', icon: <Home />, exact: true },
  {
    label: 'Recents',
    icon: <History />,
    defaultOpen: true,
    items: [{ href: '/domains/1', label: 'pixpilot.store', description: 'Domains', icon: null }],
  },
];
```

A group holding the current page opens by itself. For groups outside the navigation, use `CollapsibleGroup` from `@pixpilot/shadcn-ui`.

## MCP server

The package ships a local stdio MCP server, so coding assistants can look up the components, their props and examples:

```json
{
  "mcpServers": {
    "shadcn-dashboard": {
      "command": "npx",
      "args": ["-y", "@pixpilot/shadcn-dashboard"]
    }
  }
}
```

Tools: `list_components`, `search_components`, `get_component_details`. Metadata lives in `src/mcp/<component>/mcp.ts`; run `pnpm run mcp:generate` after changing it.
