import type { ComponentMeta } from '@internal/mcp';
import type { ClosingRowProps } from '../../components/ClosingRow';
import { defineProps } from '@internal/mcp';

type ClosingRowPropName = keyof ClosingRowProps;

export const meta: ComponentMeta<ClosingRowPropName> = {
  name: 'ClosingRow',
  category: 'Sections',
  description: "An inner page's last line and what to do next, in one row on dots.",
  props: defineProps<ClosingRowPropName>({
    title: {
      description: 'The last line, an <h2>.',
      type: 'React.ReactNode',
      required: true,
    },
    link: {
      description: 'The filled button beside it.',
      type: 'SiteLink ({ href: string; label: string })',
      required: true,
    },
    linkComponent: {
      description: "Draws the button's link; pass your router's own, such as next/link.",
      type: "'a' | React.ComponentType<SiteLinkComponentProps>",
      defaultValue: '"a"',
    },
  }),
  examples: [
    {
      title: 'End of a page',
      code: `<ClosingRow
  title="Ready to start?"
  link={{ href: '/login', label: 'Get started' }}
  linkComponent={Link}
/>`,
    },
  ],
  notes: ['For inner pages. The home page ends with ClosingBoard.'],
  related: ['ClosingBoard', 'PageTop'],
  keywords: ['call to action', 'cta', 'closing', 'button', 'get started'],
};
