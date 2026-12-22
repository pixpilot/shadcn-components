import type { ComponentMeta, OwnProps } from '@internal/mcp';
import type { DashboardUserMenuProps } from '../../components/DashboardUserMenu';
import { defineProps } from '@internal/mcp';

type DashboardUserMenuOwnProps =
  Exclude<OwnProps<DashboardUserMenuProps, 'button'>, 'variant' | 'size'> | 'name';

export const meta: ComponentMeta<DashboardUserMenuOwnProps> = {
  name: 'DashboardUserMenu',
  category: 'User',
  description:
    "The signed-in user's avatar and name as a button that opens a panel above it with account links, theme toggle and log out.",
  htmlElement: 'button',
  props: defineProps<DashboardUserMenuOwnProps>({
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
      description:
        'Shows a skeleton instead of the user. The menu can still be opened, so logging out keeps working.',
      type: 'boolean',
      defaultValue: 'false',
    },
    contentClassName: 'Class name for the panel; className goes to the name button.',
  }),
  examples: [
    {
      title: 'Account links, theme and log out',
      code: `<DashboardUserMenu name={user.name} subtitle="Admin">
  <DashboardUserMenuItem onClick={() => router.push('/dashboard/api-keys')}>
    <KeyRound /> API keys
  </DashboardUserMenuItem>
  <DashboardUserMenuSeparator />
  <DashboardUserMenuRow label="Theme">
    <ThemeModeSwitchInside size="sm" value={theme} onChange={setTheme} />
  </DashboardUserMenuRow>
  <DashboardUserMenuSeparator />
  <DashboardUserMenuItem variant="destructive" onClick={signOut}>
    <LogOut /> Log out
  </DashboardUserMenuItem>
</DashboardUserMenu>`,
    },
  ],
  notes: [
    'Place it in DashboardSidebarBottom. children can be anything, including DashboardNavigationButtons.',
    'DashboardUserMenuItem, nav items and links close the panel; other controls leave it open.',
    'DashboardUserMenuSeparator draws a line between groups and takes the shadcn Separator props.',
  ],
  related: ['DashboardUserMenuItem', 'DashboardUserMenuRow', 'DashboardSidebarUser'],
  keywords: ['user', 'account', 'profile', 'menu', 'popover', 'log out', 'avatar'],
};
