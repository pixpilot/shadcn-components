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
      description: 'Shown beside the sidebar title on desktop, usually a DashboardLogo.',
      type: 'React.ReactNode',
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
    'useDashboard returns { isSidebarOpen, setIsSidebarOpen, logo } for custom pieces inside Dashboard. DashboardProvider is that context on its own; Dashboard already includes it.',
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
