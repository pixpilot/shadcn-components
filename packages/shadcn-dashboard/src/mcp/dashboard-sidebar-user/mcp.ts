import type { ComponentMeta, OwnProps } from '@internal/mcp';
import type { DashboardSidebarUserProps } from '../../components/DashboardSidebarUser';
import { defineProps } from '@internal/mcp';

type DashboardSidebarUserOwnProps = OwnProps<DashboardSidebarUserProps, 'div'>;

export const meta: ComponentMeta<DashboardSidebarUserOwnProps> = {
  name: 'DashboardSidebarUser',
  category: 'User',
  description:
    'Static avatar, name and subtitle with a row of actions that is always shown. Prefer DashboardUserMenu when there is more than one or two actions.',
  htmlElement: 'div',
  props: defineProps<DashboardSidebarUserOwnProps>({
    name: {
      description: "The user's display name. Its initials fill the avatar.",
      type: 'string | null',
    },
    fallbackName: {
      description: 'Shown when the user has no name.',
      type: 'string',
      defaultValue: '"Your account"',
    },
    subtitle: {
      description: 'A muted line under the name, e.g. the role or email.',
      type: 'React.ReactNode',
    },
    isLoading: {
      description: 'Shows a skeleton instead of the user.',
      type: 'boolean',
      defaultValue: 'false',
    },
  }),
  examples: [
    {
      title: 'With log out',
      code: '<DashboardSidebarUser name="Jane Doe" subtitle="Admin"><LogoutButton /></DashboardSidebarUser>',
    },
  ],
  notes: ['getInitials(name) is exported for the same initials elsewhere.'],
  related: ['DashboardUserMenu', 'DashboardSidebar'],
  keywords: ['user', 'account', 'avatar', 'initials'],
};
