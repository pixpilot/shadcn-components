import type { ComponentMeta } from '@internal/mcp';

export const meta: ComponentMeta<never> = {
  name: 'DashboardPageContent',
  category: 'Page',
  description:
    'Centers a dashboard page at one consistent width and spaces its header and cards.',
  htmlElement: 'div',
  props: {},
  examples: [
    {
      title: 'Page',
      code: '<DashboardPageContent><DashboardPageHeader title="Jobs" /><DashboardCard title="Recent">…</DashboardCard></DashboardPageContent>',
    },
  ],
  related: ['DashboardPageHeader', 'DashboardCard', 'Dashboard'],
  keywords: ['page', 'container', 'width', 'spacing'],
};
