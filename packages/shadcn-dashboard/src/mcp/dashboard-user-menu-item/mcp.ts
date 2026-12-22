import type { ComponentMeta, OwnProps } from '@internal/mcp';
import type { DashboardUserMenuItemProps } from '../../components/DashboardUserMenu';
import { defineProps } from '@internal/mcp';

type DashboardUserMenuItemOwnProps = OwnProps<DashboardUserMenuItemProps, 'button'>;

export const meta: ComponentMeta<DashboardUserMenuItemOwnProps> = {
  name: 'DashboardUserMenuItem',
  category: 'User',
  description:
    'One action or link in a DashboardUserMenu. Put an icon and a label in children; choosing it closes the menu.',
  htmlElement: 'button',
  props: defineProps<DashboardUserMenuItemOwnProps>({
    variant: {
      description: 'Use destructive for actions such as log out.',
      type: '"default" | "destructive"',
      defaultValue: '"default"',
    },
    asChild: {
      description: 'Renders the single child element, e.g. a router Link, as the item.',
      type: 'boolean',
      defaultValue: 'false',
    },
  }),
  examples: [
    {
      title: 'Action',
      code: '<DashboardUserMenuItem onClick={openBilling}><CreditCard /> Billing</DashboardUserMenuItem>',
    },
    {
      title: 'Router link',
      code: '<DashboardUserMenuItem asChild><Link href="/billing"><CreditCard /> Billing</Link></DashboardUserMenuItem>',
    },
  ],
  notes: ['On mobile it also closes the sidebar sheet.'],
  related: ['DashboardUserMenu', 'DashboardUserMenuRow'],
  keywords: ['menu item', 'action', 'link', 'log out', 'settings'],
};
