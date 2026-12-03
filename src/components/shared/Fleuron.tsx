import Image from "next/image";
import PencilRule from "./PencilRule";

/**
 * Section ornament: the stipple R/W between two hand-ruled pencil lines, the
 * way a printed book closes a chapter.
 */
export default function Fleuron({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-5 ${className}`}>
      <PencilRule className="flex-1 text-pencil" />
      <Image src="/images/rw-stipple.png" alt="" width={462} height={541} className="h-11 w-auto shrink-0" />
      <PencilRule className="flex-1 text-pencil" />
    </div>
  );
}
