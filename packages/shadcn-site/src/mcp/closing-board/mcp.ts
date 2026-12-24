import type { ComponentMeta } from '@internal/mcp';
import type { ClosingBoardProps } from '../../components/ClosingBoard';
import { defineProps } from '@internal/mcp';

type ClosingBoardPropName = keyof ClosingBoardProps;

export const meta: ComponentMeta<ClosingBoardPropName> = {
  name: 'ClosingBoard',
  category: 'Sections',
  description:
    "The home page's last line, large and in the middle on dots, with what to do next.",
  props: defineProps<ClosingBoardPropName>({
    title: {
      description: 'The last line, an <h2>.',
      type: 'React.ReactNode',
      required: true,
    },
    link: {
      description: 'The filled button under it.',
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
      title: 'End of the home page',
      code: `<ClosingBoard
  title="Ready?"
  link={{ href: '/login', label: 'Get started' }}
  linkComponent={Link}
/>`,
    },
  ],
  notes: ['For the home page. Other pages end with ClosingRow.'],
  related: ['ClosingRow', 'SiteHero'],
  keywords: ['call to action', 'cta', 'closing', 'home page', 'button', 'get started'],
};
