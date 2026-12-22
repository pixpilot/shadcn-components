import type { Meta, StoryObj } from '@storybook/react';
import type { DashboardItem, DashboardNavProps } from '../src';
import { ThemeModeSwitchInside } from '@pixpilot/shadcn-ui';
import {
  Briefcase,
  CreditCard,
  FileText,
  Folder,
  Globe,
  History,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Shield,
  UserCog,
} from 'lucide-react';
import { useState } from 'react';
import {
  Dashboard,
  DashboardContent,
  DashboardHeader,
  DashboardMain,
  DashboardNavigationButtons,
  DashboardSidebar,
  DashboardSidebarBottom,
  DashboardSidebarTop,
  DashboardUserMenu,
  DashboardUserMenuItem,
  DashboardUserMenuRow,
  DashboardUserMenuSeparator,
} from '../src';

const meta: Meta<typeof Dashboard> = {
  title: 'Dashboard/Dashboard',
  component: Dashboard,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof Dashboard>;

const topItems: DashboardItem[] = [
  { href: '/overview', label: 'Overview', icon: <LayoutDashboard /> },
  { href: '/applications', label: 'Applications', icon: <Briefcase /> },
  { href: '/resumes', label: 'Resumes', icon: <FileText /> },
];

const manyItems: DashboardItem[] = [
  ...topItems,
  ...Array.from({ length: 30 }, (_, index) => ({
    href: `/project-${index + 1}/`,
    label: `Project ${index + 1}`,
    icon: <Folder />,
  })),
];

const groupedItems: DashboardNavProps['items'] = [
  ...topItems,
  {
    label: 'Recents',
    icon: <History />,
    defaultOpen: true,
    items: [
      { href: '/pixpilot', label: 'pixpilot.store', description: 'Domains', icon: null },
      { href: '/web', label: 'rehearsal-web', description: 'Workers', icon: null },
    ],
  },
  {
    label: 'Domains',
    icon: <Globe />,
    items: [
      { href: '/registrations', label: 'Registrations', icon: null },
      { href: '/transfers', label: 'Transfers', icon: null },
    ],
  },
];

function ThemeRow() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  );

  return (
    <DashboardUserMenuRow label="Theme">
      <ThemeModeSwitchInside
        size="sm"
        value={theme}
        onChange={(next) => {
          document.documentElement.classList.toggle('dark', next === 'dark');
          document.documentElement.classList.toggle('light', next !== 'dark');
          setTheme(next);
        }}
      />
    </DashboardUserMenuRow>
  );
}

function DashboardExample({ items }: Pick<DashboardNavProps, 'items'>) {
  const [pathname, setPathname] = useState('/overview');

  return (
    <Dashboard>
      <DashboardSidebar>
        <DashboardSidebarTop>
          <DashboardNavigationButtons
            items={items}
            pathname={pathname}
            onItemClick={(item) => setPathname(item.href)}
          />
        </DashboardSidebarTop>

        <DashboardSidebarBottom>
          <DashboardUserMenu name="Jane Doe" subtitle="Admin">
            <DashboardUserMenuItem onClick={() => setPathname('/billing')}>
              <CreditCard /> Billing
            </DashboardUserMenuItem>
            <DashboardUserMenuItem onClick={() => setPathname('/account')}>
              <UserCog /> Account settings
            </DashboardUserMenuItem>
            <DashboardUserMenuItem onClick={() => setPathname('/api-keys')}>
              <KeyRound /> API keys
            </DashboardUserMenuItem>
            <DashboardUserMenuItem onClick={() => setPathname('/admin')}>
              <Shield /> Admin
            </DashboardUserMenuItem>
            <DashboardUserMenuSeparator />
            <ThemeRow />
            <DashboardUserMenuSeparator />
            <DashboardUserMenuItem variant="destructive">
              <LogOut /> Log out
            </DashboardUserMenuItem>
          </DashboardUserMenu>
        </DashboardSidebarBottom>
      </DashboardSidebar>

      <DashboardContent>
        <DashboardHeader />

        <DashboardMain>
          <h1 className="text-2xl font-semibold">Page content</h1>
          <p className="text-muted-foreground mt-2">Current page: {pathname}</p>
        </DashboardMain>
      </DashboardContent>
    </Dashboard>
  );
}

/**
 * Full dashboard shell. The user's name is pinned to the bottom of the sidebar;
 * click it for the account items, theme and log out. On small screens open the
 * sidebar with the hamburger.
 */
export const Default: Story = {
  render: () => <DashboardExample items={topItems} />,
};

/** More items than fit: only the navigation scrolls, the name stays in view. */
export const LongNavigation: Story = {
  render: () => <DashboardExample items={manyItems} />,
};

/** Groups open and close on click; the one with the current page opens itself. */
export const GroupedNavigation: Story = {
  render: () => <DashboardExample items={groupedItems} />,
};
