/**
 * A hand-ruled pencil line (the brand video's line strip). Colour comes from
 * the text colour, so pass a text class: `text-pencil` on paper (default),
 * `text-white/25` on Deep Forest, `text-forest` for an accent rule.
 */
export default function PencilRule({ className = "text-pencil" }: { className?: string }) {
  return <span aria-hidden="true" className={`pencil-rule ${className}`} />;
}
