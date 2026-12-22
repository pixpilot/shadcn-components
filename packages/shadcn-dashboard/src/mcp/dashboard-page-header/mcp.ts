import type { ComponentMeta } from '@internal/mcp';
import type { DashboardPageHeaderProps } from '../../components/DashboardPageHeader';
import { defineProps } from '@internal/mcp';

type DashboardPageHeaderDocumentedProps = Extract<keyof DashboardPageHeaderProps, string>;

export const meta: ComponentMeta<DashboardPageHeaderDocumentedProps> = {
  name: 'DashboardPageHeader',
  category: 'Page',
  description:
    'The header a dashboard page opens with: title, optional description, icon tile and actions.',
  props: defineProps<DashboardPageHeaderDocumentedProps>({
    title: { description: 'The page title.', type: 'React.ReactNode', required: true },
    description: {
      description: 'Supporting text under the title.',
      type: 'React.ReactNode',
    },
    icon: {
      description: 'Shown in a bordered tile left of the title.',
      type: 'React.ReactNode',
    },
    actions: {
      description: 'Page-level actions beside the title, below it when narrow.',
      type: 'React.ReactNode',
    },
    as: {
      description: 'Heading level. Use h2 only when the page already has an h1.',
      type: '"h1" | "h2" | "h3"',
      defaultValue: '"h1"',
    },
    className: 'Additional class name for the wrapper.',
  }),
  examples: [
    {
      title: 'With an action',
      code: '<DashboardPageHeader title="API keys" description="Keys for your apps." icon={<KeyRound />} actions={<Button>New key</Button>} />',
    },
  ],
  related: ['DashboardPageContent', 'DashboardCard'],
  keywords: ['page header', 'title', 'heading', 'actions'],
};
