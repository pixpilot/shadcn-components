/** Thin diagonal lines beside the frame, so quiet they are barely seen. */
export function StripedEdge() {
  return (
    <div
      aria-hidden="true"
      className="bg-[repeating-linear-gradient(135deg,var(--site-stripe)_0_1px,transparent_1px_18px)] opacity-70"
    />
  );
}
