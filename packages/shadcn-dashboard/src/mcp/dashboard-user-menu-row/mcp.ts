import type { ComponentMeta, OwnProps } from '@internal/mcp';
import type { DashboardUserMenuRowProps } from '../../components/DashboardUserMenu';
import { defineProps } from '@internal/mcp';

type DashboardUserMenuRowOwnProps = OwnProps<DashboardUserMenuRowProps, 'div'>;

export const meta: ComponentMeta<DashboardUserMenuRowOwnProps> = {
  name: 'DashboardUserMenuRow',
  category: 'User',
  description:
    'A labelled control in a DashboardUserMenu, such as a theme toggle. Using the control leaves the menu open.',
  htmlElement: 'div',
  props: defineProps<DashboardUserMenuRowOwnProps>({
    label: {
      description: 'Text on the left; the control goes in children, on the right.',
      type: 'React.ReactNode',
    },
  }),
  examples: [
    {
      title: 'Theme toggle',
      code: '<DashboardUserMenuRow label="Theme"><ThemeModeSwitchInside size="sm" value={theme} onChange={setTheme} /></DashboardUserMenuRow>',
    },
  ],
  related: ['DashboardUserMenu', 'DashboardUserMenuItem'],
  keywords: ['theme', 'dark mode', 'toggle', 'setting', 'row'],
};
