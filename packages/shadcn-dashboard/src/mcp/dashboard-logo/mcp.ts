import type { ComponentMeta } from '@internal/mcp';

export const meta: ComponentMeta<never> = {
  name: 'DashboardLogo',
  category: 'Layout',
  description:
    'Round icon-sized button for the brand logo. Pass it to the logo prop of Dashboard.',
  htmlElement: 'button',
  props: {},
  examples: [
    {
      title: 'Logo that goes home',
      code: '<DashboardLogo aria-label="Home" onClick={() => router.push(\'/dashboard\')}><Logo /></DashboardLogo>',
    },
  ],
  notes: ['Also takes the props of Button from @pixpilot/shadcn-ui.'],
  related: ['Dashboard'],
  keywords: ['logo', 'brand', 'home'],
};
