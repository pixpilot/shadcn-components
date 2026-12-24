import type { ComponentMeta } from '@internal/mcp';

export const meta: ComponentMeta<never> = {
  name: 'ClassNames',
  category: 'Styles',
  description:
    'Not a component: the exported class name strings for your own parts, so their type, buttons, links and spacing match the site, and the theme.css colours to use.',
  props: {},
  examples: [
    {
      title: 'Your own section',
      code: `import { buttonClassName, h2ClassName, sectionsClassName, sidePadding } from '@pixpilot/shadcn-site';

<main className={sectionsClassName}>
  <section className={\`\${sidePadding} py-11\`}>
    <h2 className={h2ClassName}>Plans</h2>
    <p className="text-muted-foreground">Change or stop at any time.</p>
    <Link href="/pricing" className={buttonClassName}>See prices</Link>
  </section>
</main>`,
    },
  ],
  notes: [
    'h1ClassName, h2ClassName, h3ClassName: the type of titles.',
    'mainButtonClassName: the filled button, for the one thing to do next. buttonClassName: the quiet button, with a line around it. textLinkClassName: a link in a sentence. All three go on a link or a button.',
    "sectionsClassName: on a page's <main>, a hairline between its sections.",
    "sidePadding: the space beside a section's words. dotsClassName: the grid of small dots.",
    "Colours: use the shadcn theme's names (bg-background, text-muted-foreground, border-input); theme.css gives them this look's values on these pages only. Five more variables: --site-title, --site-number, --site-dots, --site-stripe, --site-button-hover, in Tailwind text-(--site-title).",
    'One column becomes many at 921 px: use min-[921px]: in your own parts too.',
  ],
  related: ['SiteShell', 'DottedBoard'],
  keywords: [
    'class names',
    'typography',
    'heading',
    'button',
    'link',
    'colors',
    'css variables',
    'theme.css',
    'spacing',
    'styles',
  ],
};
