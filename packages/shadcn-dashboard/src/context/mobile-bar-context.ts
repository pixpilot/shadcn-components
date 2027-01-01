'use client';

import { createContext } from 'react';

/** The part of the mobile top bar a page can fill, or `null` outside a `Dashboard`. */
export const MobileBarContext = createContext<HTMLElement | null>(null);
