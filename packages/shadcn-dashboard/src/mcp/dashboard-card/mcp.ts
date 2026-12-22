import type { ComponentMeta, OwnProps } from '@internal/mcp';
import type { DashboardCardProps } from '../../components/DashboardCard';
import { defineProps } from '@internal/mcp';

type DashboardCardOwnProps = OwnProps<DashboardCardProps, 'div'> | 'title';

export const meta: ComponentMeta<DashboardCardOwnProps> = {
  name: 'DashboardCard',
  category: 'Page',
  description:
    'The card a dashboard section sits in, with an optional heading, description and action.',
  htmlElement: 'div',
  props: defineProps<DashboardCardOwnProps>({
    title: {
      description: 'Section heading. Leave it out when the body has its own.',
      type: 'React.ReactNode',
    },
    description: {
      description: 'Supporting text under the heading.',
      type: 'React.ReactNode',
    },
    action: { description: 'Controls at the top right.', type: 'React.ReactNode' },
    destructive: {
      description: 'Marks a dangerous section, e.g. deleting an account.',
      type: 'boolean',
      defaultValue: 'false',
    },
  }),
  examples: [
    {
      title: 'Section',
      code: '<DashboardCard title="Profile" description="Your public details." action={<Button>Edit</Button>}>…</DashboardCard>',
    },
  ],
  related: ['DashboardPageContent', 'DashboardPageHeader'],
  keywords: ['card', 'section', 'panel', 'danger zone'],
};
