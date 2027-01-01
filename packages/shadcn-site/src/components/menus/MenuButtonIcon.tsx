/** Two lines, or a cross. */
export function MenuButtonIcon({ isOpen = false }: { isOpen?: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={isOpen ? 'M18 6L6 18M6 6l12 12' : 'M3 8h18M3 16h18'} />
    </svg>
  );
}
