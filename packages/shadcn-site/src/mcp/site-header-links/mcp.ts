import type { ComponentMeta } from '@internal/mcp';
import type { SiteHeaderLinksProps } from '../../components/SiteHeaderLinks';
import { defineProps } from '@internal/mcp';

type SiteHeaderLinksPropName = keyof SiteHeaderLinksProps;

export const meta: ComponentMeta<SiteHeaderLinksPropName> = {
  name: 'SiteHeaderLinks',
  category: 'Phone menus',
  description:
    "The header's links without a list around them, the current page's marked. For a menu of your own.",
  props: defineProps<SiteHeaderLinksPropName>({
    links: {
      description: 'The links.',
      type: 'readonly SiteLink[] ({ href; label; icon?; group? })',
      required: true,
    },
    linkComponent: {
      description: 'Draws the links.',
      type: "'a' | React.ComponentType<SiteLinkComponentProps>",
      required: true,
    },
    pathname: {
      description: 'The address someone is on, to mark its link.',
      type: 'string',
    },
    className: { description: "Each link's own classes.", type: 'string' },
    children: {
      description: 'What is in a link; not set, its label. `index` counts from 0.',
      type: '(link: SiteLink, index: number) => React.ReactNode',
    },
  }),
  examples: [
    {
      title: 'Numbered links',
      code: `<SiteHeaderLinks links={links} linkComponent={Link}>
  {(link, index) => \`\${index + 1}. \${link.label}\`}
</SiteHeaderLinks>`,
    },
  ],
  related: ['MenuScreen', 'SiteHeader'],
  keywords: ['links', 'navigation', 'custom menu'],
};
