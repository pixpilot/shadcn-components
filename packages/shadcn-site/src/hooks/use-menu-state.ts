import { useEffect, useState } from 'react';

/** Where every link fits on one line; the same width as `wide` in `SiteHeader`. */
const WIDE_FROM = 1160;

/** Whether the phone menu is open. Another page or a wide window closes it. */
export function useMenuState(
  pathname: string | undefined,
): readonly [isOpen: boolean, setIsOpen: (isOpen: boolean) => void] {
  const [isOpen, setIsOpen] = useState(false);
  const [openedOn, setOpenedOn] = useState(pathname);

  // The header stays between pages, so the browser's Back would leave it open.
  if (openedOn !== pathname) {
    setOpenedOn(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return undefined;
    // CSS hides the menu there, but the page would stay locked behind it.
    const onResize = () => {
      if (window.innerWidth >= WIDE_FROM) setIsOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isOpen]);

  return [isOpen, setIsOpen];
}
