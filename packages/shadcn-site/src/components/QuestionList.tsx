import type { SiteQuestion } from '../types';
import { cn } from '@pixpilot/shadcn';

export interface QuestionListProps {
  items: readonly SiteQuestion[];
  /** Whether the first question starts open. */
  firstOpen?: boolean;
}

/** Questions that open one by one, without JavaScript. */
export function QuestionList({ items, firstOpen = false }: QuestionListProps) {
  return (
    <>
      {items.map((item, index) => (
        <details
          key={item.question}
          open={firstOpen && index === 0}
          className="group px-[18px] not-last:border-b min-[921px]:px-9"
        >
          <summary
            className={cn(
              'flex items-center justify-between gap-4',
              'min-h-[84px] py-4',
              'cursor-pointer',
              'text-xl font-medium text-(--site-title)',
              'list-none [&::-webkit-details-marker]:hidden',
              "after:content-['+'/''] group-open:after:content-['–'/'']",
              'after:text-muted-foreground after:text-[26px] after:leading-none after:font-normal',
            )}
          >
            {item.question}
          </summary>
          <p className="text-muted-foreground -mt-2 pb-[26px]">{item.answer}</p>
        </details>
      ))}
    </>
  );
}
