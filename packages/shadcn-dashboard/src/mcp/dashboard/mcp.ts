import type { ComponentMeta, OwnProps } from '@internal/mcp';
import type { DashboardProps } from '../../context/dashboard-context';
import { defineProps } from '@internal/mcp';

type DashboardOwnProps = OwnProps<DashboardProps, 'div'>;

export const meta: ComponentMeta<DashboardOwnProps> = {
  name: 'Dashboard',
  category: 'Layout',
  description:
    'Responsive dashboard shell: a fixed sidebar on desktop, a sheet opened from a hamburger on mobile, and a content column with an optional header.',
  htmlElement: 'div',
  props: defineProps<DashboardOwnProps>({
    logo: {
      description:
        'Shown beside the sidebar title on desktop, and above the icons when the sidebar is collapsed; usually a DashboardLogo.',
      type: 'React.ReactNode',
    },
    isSidebarCollapsed: {
      description:
        'Whether the desktop sidebar is shrunk to its icons. Use with onSidebarCollapsedChange to control the state; it is then not saved in the browser.',
      type: 'boolean',
    },
    defaultSidebarCollapsed: {
      description:
        'The state until the user first collapses or expands the sidebar; the choice is then remembered in localStorage.',
      type: 'boolean',
      defaultValue: 'false',
    },
    onSidebarCollapsedChange: {
      description: 'Called when the user collapses or expands the sidebar.',
      type: '(isCollapsed: boolean) => void',
    },
    sidebarStorageKey: {
      description:
        'The localStorage key that remembers whether the sidebar is collapsed. Set it when one site has several dashboards.',
      type: 'string',
      defaultValue: '"dashboard-sidebar-collapsed"',
    },
  }),
  examples: [
    {
      title: 'Full layout',
      code: `<Dashboard logo={<DashboardLogo onClick={goHome}><Logo /></DashboardLogo>}>
  <DashboardSidebar>
    <DashboardSidebarTop>
      <DashboardNavigationButtons items={items} pathname={pathname} onItemClick={(item) => router.push(item.href)} />
    </DashboardSidebarTop>
    <DashboardSidebarBottom>
      <DashboardUserMenu name="Jane Doe" subtitle="Admin">
        <DashboardUserMenuItem onClick={signOut}><LogOut /> Log out</DashboardUserMenuItem>
      </DashboardUserMenu>
    </DashboardSidebarBottom>
  </DashboardSidebar>
  <DashboardContent>
    <DashboardHeader>{headerActions}</DashboardHeader>
    <DashboardMain>
      <DashboardPageContent>
        <DashboardPageHeader title="Jobs" />
        <DashboardCard title="Recent">…</DashboardCard>
      </DashboardPageContent>
    </DashboardMain>
  </DashboardContent>
</Dashboard>`,
    },
  ],
  notes: [
    'DashboardContent is the right-hand column; DashboardHeader (optional, right-aligns its children) and the scrolling DashboardMain go inside it. All three take standard div props.',
    'useDashboard returns { isSidebarOpen, setIsSidebarOpen, isSidebarCollapsed, setIsSidebarCollapsed, logo } for custom pieces inside Dashboard. DashboardProvider is that context on its own; Dashboard already includes it.',
    'The package never routes or signs out by itself: pass router calls, user and brand in.',
  ],
  related: [
    'DashboardSidebar',
    'DashboardNavigationButtons',
    'DashboardUserMenu',
    'DashboardPageContent',
  ],
  keywords: ['dashboard', 'layout', 'shell', 'admin', 'app shell', 'responsive'],
};
