import type { ComponentMeta } from '@internal/mcp';

export const meta: ComponentMeta<never> = {
  name: 'DashboardSidebar',
  category: 'Layout',
  description:
    'The dashboard sidebar, with a scrolling DashboardSidebarTop for navigation and a DashboardSidebarBottom that stays in view for the user.',
  htmlElement: 'div',
  props: {},
  examples: [
    {
      title: 'Navigation above, user pinned below',
      code: `<DashboardSidebar>
  <DashboardSidebarTop>
    <DashboardNavigationButtons items={items} pathname={pathname} onItemClick={navigate} />
  </DashboardSidebarTop>
  <DashboardSidebarBottom>
    <DashboardUserMenu name="Jane Doe">{menuItems}</DashboardUserMenu>
  </DashboardSidebarBottom>
</DashboardSidebar>`,
    },
  ],
  notes: [
    'Must be inside Dashboard. The children render in both the desktop sidebar and the mobile sheet.',
    'On mobile the sheet closes after a click on a link, a nav item or a DashboardUserMenuItem; other controls leave it open.',
    'A button at the top shrinks the desktop sidebar to icons: hovering one shows its label, and groups and items with children open a panel to the right. The mobile sheet always shows labels.',
    'Custom sidebar content must fit the collapsed sidebar: useIsInCollapsedSidebar() returns true there, and false in the mobile sheet and in panels.',
    'Keep DashboardSidebarBottom short: put account links in a DashboardUserMenu instead of listing them there.',
  ],
  related: ['Dashboard', 'DashboardNavigationButtons', 'DashboardUserMenu'],
  keywords: [
    'sidebar',
    'navbar',
    'drawer',
    'scroll',
    'collapse',
    'icon rail',
    'sticky footer',
  ],
};
