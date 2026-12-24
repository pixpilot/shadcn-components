import type { ComponentMeta } from '@internal/mcp';
import type { DottedBoardProps } from '../../components/DottedBoard';
import { defineProps } from '@internal/mcp';

type DottedBoardPropName = keyof DottedBoardProps;

export const meta: ComponentMeta<DottedBoardPropName> = {
  name: 'DottedBoard',
  category: 'Layout',
  description: 'A grid of small dots behind what is on it.',
  props: defineProps<DottedBoardPropName>({
    className: {
      description: 'Its size, space and border; it has none of its own.',
      type: 'string',
    },
    children: { description: 'What is on the dots.', type: 'React.ReactNode' },
  }),
  examples: [
    {
      title: 'A picture on dots',
      code: `<DottedBoard className="bg-card grid h-[250px] w-full place-items-center rounded-2xl border">
  <Picture />
</DottedBoard>`,
    },
  ],
  related: ['CentredBoard', 'ClosingBoard', 'ClassNames'],
  keywords: ['dots', 'dotted', 'background', 'pattern', 'board'],
};
