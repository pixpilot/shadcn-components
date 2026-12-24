import type { ComponentMeta } from '@internal/mcp';
import type { SiteFooterProps } from '../../components/SiteFooter';
import { defineProps } from '@internal/mcp';

type SiteFooterPropName = keyof SiteFooterProps;

export const meta: ComponentMeta<SiteFooterPropName> = {
  name: 'SiteFooter',
  category: 'Layout',
  description: 'The footer of every public page: logo, name and links.',
  props: defineProps<SiteFooterPropName>({
    logo: { description: 'Shown before the name.', type: 'React.ReactNode' },
    name: {
      description: "The app's name.",
      type: 'React.ReactNode',
      required: true,
    },
    links: {
      description: 'The links, in a row that wraps.',
      type: 'readonly SiteLink[] ({ href: string; label: string })',
      required: true,
    },
    linkComponent: {
      description: "Draws the links; pass your router's own, such as next/link.",
      type: "'a' | React.ComponentType<SiteLinkComponentProps>",
      defaultValue: '"a"',
    },
    navigationLabel: {
      description: "The links' name for screen readers.",
      type: 'string',
      defaultValue: '"Footer"',
    },
  }),
  examples: [
    {
      title: 'Footer',
      code: `<SiteFooter
  logo={<Logo />}
  name="Acme"
  links={[
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' },
  ]}
  linkComponent={Link}
/>`,
    },
  ],
  related: ['SiteShell', 'SiteHeader'],
  keywords: ['footer', 'links', 'privacy', 'terms'],
};
