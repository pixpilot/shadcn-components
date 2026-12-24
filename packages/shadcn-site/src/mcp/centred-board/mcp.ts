import type { ComponentMeta } from '@internal/mcp';
import type { CentredBoardProps } from '../../components/CentredBoard';
import { defineProps } from '@internal/mcp';

type CentredBoardPropName = keyof CentredBoardProps;

export const meta: ComponentMeta<CentredBoardPropName> = {
  name: 'CentredBoard',
  category: 'Page',
  description:
    'One thing in the middle of the page, on dots: signing in, a message, a 404.',
  props: defineProps<CentredBoardPropName>({
    children: {
      description: 'What is in the middle, such as a sign-in form.',
      type: 'React.ReactNode',
      required: true,
    },
  }),
  examples: [
    {
      title: '404 page',
      code: `<main className="grid">
  <CentredBoard>
    <div className="px-[18px] text-center">
      <h1 className={h1ClassName}>This page doesn’t exist</h1>
      <Link href="/" className={mainButtonClassName}>Go to the home page</Link>
    </div>
  </CentredBoard>
</main>`,
    },
  ],
  notes: [
    'Make its <main> a grid, so it fills the page.',
    'It is centred from top to bottom only; centre your content from side to side yourself.',
  ],
  related: ['SiteShell', 'DottedBoard'],
  keywords: [
    'center',
    'centered',
    'sign in',
    'login',
    'auth',
    '404',
    'not found',
    'message',
  ],
};
