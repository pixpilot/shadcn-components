import type { ComponentMeta } from '@internal/mcp';
import type { RuledFrameProps } from '../../components/RuledFrame';
import { defineProps } from '@internal/mcp';

type RuledFramePropName = keyof RuledFrameProps;

export const meta: ComponentMeta<RuledFramePropName> = {
  name: 'RuledFrame',
  category: 'Layout',
  description:
    'The frame alone: one column with a hairline down each side and under each of its children, and striped edges beside it.',
  props: defineProps<RuledFramePropName>({
    children: {
      description:
        'Each direct child gets a line under it; a <main> grows, so the frame is at least as tall as the screen.',
      type: 'React.ReactNode',
      required: true,
    },
  }),
  examples: [
    {
      title: 'Frame',
      code: `<div data-site className="bg-background text-foreground">
  <RuledFrame>
    <main>…</main>
  </RuledFrame>
</div>`,
    },
  ],
  notes: [
    'SiteShell already includes it. On its own it needs data-site on an element around it, which gives it the colours.',
  ],
  related: ['SiteShell'],
  keywords: ['frame', 'column', 'border', 'hairline', 'stripes', 'container'],
};
