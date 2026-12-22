import type { ComponentMeta, OwnProps } from '@internal/mcp';
import type { DashboardNavProps } from '../../components/DashboardNavigation';
import { defineProps } from '@internal/mcp';

type DashboardNavOwnProps = OwnProps<DashboardNavProps, 'div'>;

export const meta: ComponentMeta<DashboardNavOwnProps> = {
  name: 'DashboardNavigationButtons',
  category: 'Navigation',
  description:
    'Vertical list of navigation buttons with icons and active state, plus groups that open and close on click.',
  htmlElement: 'div',
  props: defineProps<DashboardNavOwnProps>({
    items: {
      description: 'The navigation items and groups (DashboardItemGroup), in order.',
      type: '({ href: string; label: string; description?: string; icon: React.ReactNode; location?: "top" | "bottom"; exact?: boolean; children?: DashboardItem[] } | { label: string; items: DashboardItem[]; icon?: React.ReactNode; location?: "top" | "bottom"; defaultOpen?: boolean })[]',
      required: true,
      notes: [
        'An item is active on its href and every route beneath it; set exact on a root item such as /dashboard.',
        'children show only while their parent is active.',
        'A group has items instead of an href. It only opens and closes, and opens by itself when it holds the current page.',
      ],
    },
    pathname: {
      description: 'The current path, used to mark the active item.',
      type: 'string',
      required: true,
    },
    location: {
      description:
        'Renders only the items with this same location. Without it, only items that have no location render.',
      type: '"top" | "bottom"',
    },
    onItemClick: {
      description: 'Called with the clicked item. Route from here.',
      type: '(item: DashboardItem) => void',
    },
  }),
  examples: [
    {
      title: 'Navigation',
      code: `<DashboardNavigationButtons
  items={[
    { href: '/dashboard', label: 'Home', icon: <Home />, exact: true },
    { href: '/dashboard/jobs', label: 'Jobs', icon: <Briefcase /> },
  ]}
  pathname={pathname}
  onItemClick={(item) => router.push(item.href)}
/>`,
    },
    {
      title: 'Collapsible group',
      code: `<DashboardNavigationButtons
  items={[
    { href: '/home', label: 'Home', icon: <Home /> },
    {
      label: 'Recents',
      icon: <History />,
      defaultOpen: true,
      items: [{ href: '/domains/1', label: 'pixpilot.store', description: 'Domains', icon: null }],
    },
  ]}
  pathname={pathname}
  onItemClick={(item) => router.push(item.href)}
/>`,
    },
  ],
  notes: [
    'Give every top-level item and group an icon: it is all the collapsed sidebar shows. Without one it shows the first letter of the label.',
    'For a group outside navigation, use CollapsibleGroup from @pixpilot/shadcn-ui.',
    'Can also be placed inside a DashboardUserMenu; choosing an item closes it.',
  ],
  related: ['DashboardSidebar', 'DashboardUserMenu'],
  keywords: [
    'navigation',
    'nav',
    'menu',
    'links',
    'active',
    'nested',
    'group',
    'collapsible',
    'tree',
  ],
};
