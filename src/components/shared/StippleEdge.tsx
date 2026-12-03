/**
 * The stipple dissolve where a Deep Forest band meets paper. Place it inside a
 * `relative` Deep Forest section: `below` hangs the dots off the bottom edge
 * into the next section's top padding; `above` rises off the top edge into
 * the previous one. Decorative only.
 */
export default function StippleEdge({ side = "below" }: { side?: "below" | "above" }) {
  return (
    <div
      aria-hidden="true"
      className={`stipple-edge pointer-events-none absolute inset-x-0 z-10 ${
        side === "below" ? "top-full" : "bottom-full -scale-y-100"
      }`}
    />
  );
}
