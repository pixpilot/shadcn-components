/** Three pages in a pile, drawn with the look's own colours, so it works in dark and light. */
export function SamplePicture() {
  return (
    <svg
      viewBox="0 0 520 420"
      width="100%"
      className="text-(--site-title)"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      role="img"
      aria-label="Three pages of a notebook in a pile"
    >
      {[260, 180, 100].map((y) => (
        <path
          key={y}
          d={`M260 ${y - 70}L480 ${y + 20}L260 ${y + 110}L40 ${y + 20}Z`}
          fill="var(--color-background)"
        />
      ))}
      <path
        d="M180 105L300 56M210 117L330 68M240 129L320 96"
        fill="none"
        stroke="var(--color-muted-foreground)"
      />
    </svg>
  );
}
