import type { SiteMenuProps } from '../types';
import { defineProps } from '@internal/mcp';

/** The props of every phone menu; `SiteHeader` fills them in. */
export const menuProps = defineProps<keyof SiteMenuProps>({
  label: {
    description: "The name of the menu's `<nav>` for screen readers.",
    type: 'string',
    required: true,
  },
  closeLabel: {
    description: "The name of the menu's own close button for screen readers.",
    type: 'string',
    required: true,
  },
  links: {
    description: "The header's links.",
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
  bar: {
    description: "The header's own line, with a close button.",
    type: 'React.ReactNode',
    required: true,
  },
  action: { description: "The header's `menuAction`.", type: 'React.ReactNode' },
  account: {
    description: "The header's `account`, for a menu that covers the header.",
    type: 'React.ReactNode',
  },
});
