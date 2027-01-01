import type { ComponentMeta } from '@internal/mcp';
import type { DashboardMobileBarProps } from '../../components/DashboardMobileBar';
import { defineProps } from '@internal/mcp';

export const meta: ComponentMeta<keyof DashboardMobileBarProps> = {
  name: 'DashboardMobileBar',
  category: 'Layout',
  description:
    'Puts a page’s own content, such as its name and a switch, in the top bar of small screens, in place of "Dashboard". Render it anywhere inside a Dashboard.',
  props: defineProps<keyof DashboardMobileBarProps>({
    children: {
      description: 'Laid out in a row beside the menu button. Empty, the title shows.',
      type: 'React.ReactNode',
    },
  }),
  examples: [
    {
      title: 'A name with a switch',
      code: `<DashboardMobileBar>
  <p className="min-w-0 flex-1 truncate text-sm font-medium">{video.name}</p>
  <ViewSwitch />
</DashboardMobileBar>`,
    },
  ],
  notes: [
    'The bar exists below the md breakpoint only. On larger screens show the same content in the page, e.g. in a `hidden md:flex` line.',
  ],
  related: ['Dashboard', 'DashboardHeader'],
  keywords: ['mobile', 'phone', 'top bar', 'app bar', 'title', 'header'],
};
