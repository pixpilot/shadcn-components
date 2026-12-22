/** Returns null when nothing was saved or the browser blocks storage. */
export function readSidebarCollapsed(key: string): boolean | null {
  try {
    const value = window.localStorage.getItem(key);
    return value === 'true' || value === 'false' ? value === 'true' : null;
  } catch {
    return null;
  }
}

export function saveSidebarCollapsed(key: string, isCollapsed: boolean): void {
  try {
    window.localStorage.setItem(key, String(isCollapsed));
  } catch {
    // Storage is blocked or full: the choice then lasts until the page closes.
  }
}
