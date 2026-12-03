"use client";

import Link from "next/link";
import RWMark from "./RWMark";

interface LogoProps {
  variant?: "horizontal" | "vertical";
  /** "dark" sits on Deep Forest (Ivory wordmark); "light" sits on paper (Deep Forest wordmark). */
  theme?: "light" | "dark";
  className?: string;
  href?: string;
  showTagline?: boolean;
}

/**
 * The deck and brochure lockup in live type: the gold R/W mark, a thin
 * Forest Green 50 rule, and "RECIPROCAL WEALTH" in Inter Black. Replaces the
 * PNG logos so the mark stays crisp at any size and the name matches the
 * cover wordmark.
 */
export default function Logo({
  variant = "horizontal",
  theme = "light",
  className = "",
  href,
  showTagline = false,
}: LogoProps) {
  const wordColor = theme === "dark" ? "text-ivory" : "text-deep-forest";
  const tagColor = theme === "dark" ? "text-forest-50" : "text-forest";

  const lockup =
    variant === "horizontal" ? (
      <div className={`inline-flex flex-col items-start ${className}`}>
        <div className="flex items-center gap-3" aria-label="Reciprocal Wealth">
          <RWMark className="h-10 w-auto" title="" />
          <span className="h-8 w-px bg-forest-50" aria-hidden="true" />
          <span
            className={`font-black uppercase leading-[1.05] tracking-[0.16em] text-[12.5px] ${wordColor}`}
          >
            Reciprocal
            <br />
            Wealth
          </span>
        </div>
        {showTagline && (
          <span className={`mt-2 font-serif text-sm italic ${tagColor}`}>Invested Together.</span>
        )}
      </div>
    ) : (
      <div className={`inline-flex flex-col items-center ${className}`} aria-label="Reciprocal Wealth">
        <RWMark className="h-20 w-auto" title="" />
        <span
          className={`mt-4 font-black uppercase tracking-[0.2em] text-[15px] ${wordColor}`}
        >
          Reciprocal Wealth
        </span>
        {showTagline && (
          <span className={`mt-1.5 font-serif text-sm italic ${tagColor}`}>Invested Together.</span>
        )}
      </div>
    );

  if (href) {
    return (
      <Link href={href} className="inline-block" aria-label="Reciprocal Wealth home">
        {lockup}
      </Link>
    );
  }

  return lockup;
}
