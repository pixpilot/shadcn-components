import type { SiteLink, SiteQuestion, SmallCell } from '../src';

/* Sample words and drawings for the stories; an app brings its own. */

/** A drawing in one line, in the colour of the words around it. */
export function LineIcon({ path, size = 26 }: { path: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export const LOGO_PATH = 'M3 4h18v16H3zM8 9h8M8 13h5';

export const siteName = 'Notebook';

export const headerLinks: SiteLink[] = [
  { href: '#examples', label: 'Examples' },
  { href: '#how', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#developers', label: 'Developers' },
  { href: '#guide', label: 'Guide' },
  { href: '#questions', label: 'Questions' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export const footerLinks: SiteLink[] = [
  ...headerLinks.slice(2),
  { href: '#privacy', label: 'Privacy' },
  { href: '#terms', label: 'Terms' },
];

export const examples = [
  { title: 'Meeting notes', text: 'Who said what, and what happens next.' },
  { title: 'Reading list', text: 'Every article you saved, with your marks in it.' },
  { title: 'Trip plan', text: 'Days, tickets and places on one page.' },
];

export const steps = [
  { title: 'Write it down', text: 'Type, paste or speak. Nothing to set up first.' },
  { title: 'Find it again', text: 'Search by any word, or by the day you wrote it.' },
  { title: 'Share a page', text: 'Send a link. Take it back whenever you like.' },
];

export const smallCells: SmallCell[] = [
  {
    label: 'Lists',
    icon: <LineIcon path="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />,
  },
  { label: 'Pictures', icon: <LineIcon path="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" /> },
  { label: 'Tables', icon: <LineIcon path="M3 5h18v14H3zM3 10h18M3 15h18M10 5v14" /> },
  {
    label: 'Voice notes',
    icon: <LineIcon path="M12 3v11M8 7v5a4 4 0 0 0 8 0V7M12 17v4" />,
  },
  { label: 'Tags', icon: <LineIcon path="M4 4h8l8 8-8 8-8-8zM8 8h.01" /> },
  {
    label: 'Reminders',
    icon: <LineIcon path="M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16M12 8v4l3 2" />,
  },
  {
    label: 'Search',
    icon: (
      <LineIcon path="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M15.5 15.5L21 21" />
    ),
  },
  {
    label: 'Links',
    icon: <LineIcon path="M8 12h8M9 7H7a5 5 0 0 0 0 10h2M15 7h2a5 5 0 0 1 0 10h-2" />,
  },
  { label: 'Export', icon: <LineIcon path="M12 3v12M7 10l5 5 5-5M4 20h16" /> },
  {
    label: 'Undo',
    icon: <LineIcon path="M4 9h10a5.5 5.5 0 0 1 0 11H8M8 4.5L3.5 9L8 13.5" />,
  },
];

export const questions: SiteQuestion[] = [
  {
    question: 'Does it work without internet?',
    answer: 'Yes. Your pages are on your computer, and sync when you are back online.',
  },
  {
    question: 'Can I take my notes with me?',
    answer: 'Export everything as plain text files, at any time.',
  },
  {
    question: 'Who can see my pages?',
    answer: 'Only you, until you share a page with a link.',
  },
];
