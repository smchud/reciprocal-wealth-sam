import Image from "next/image";
import FadeIn from "./FadeIn";
import PencilRule from "./PencilRule";
import { founders, SHOW_SCHOOL_SEALS, type Founder } from "@/data/founders";

/**
 * The Comprehensive Overview's "Who We Are" spread, on the web: each founder's
 * flat-cut stipple portrait stands on a hand-ruled ground line beside a
 * shadowed name card, with the bio, a second rule and the schools beneath.
 * Sam sits right and Jake left, as in the deck; from `lg` up the two interlock
 * (Jake's portrait rises into the space beside Sam's bio).
 */
export default function FounderSpread({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <div className="space-y-20 sm:space-y-24 lg:space-y-0">
      {founders.map((founder, i) => (
        <FadeIn key={founder.name} delay={i * 150} className={i > 0 ? "lg:-mt-[200px]" : ""}>
          <FounderBlock founder={founder} side={i % 2 === 0 ? "right" : "left"} headingLevel={headingLevel} />
        </FadeIn>
      ))}
    </div>
  );
}

function FounderBlock({
  founder,
  side,
  headingLevel: Heading,
}: {
  founder: Founder;
  side: "right" | "left";
  headingLevel: "h2" | "h3";
}) {
  const right = side === "right";

  const portrait = (
    <div className="relative w-[230px] sm:w-[250px] lg:w-[270px] shrink-0 aspect-[1488/1700]">
      <Image
        src={founder.image}
        alt={`Stipple portrait of ${founder.name}`}
        fill
        sizes="(min-width: 1024px) 270px, 250px"
        quality={95}
        className="object-contain object-bottom"
      />
    </div>
  );

  const card = (
    <div
      className="absolute bottom-0 left-1/2 z-[1] -translate-x-1/2 translate-y-1/2 sm:static sm:mb-2.5 sm:translate-x-0 sm:translate-y-0 shrink-0 rounded-[10px] border border-pencil/60 bg-card px-6 py-3.5 text-center shadow-[0_5px_7px_-2px_rgba(26,26,24,0.45)]"
    >
      <Heading className="font-serif text-[20px] font-bold leading-tight text-near-black whitespace-nowrap">
        {founder.name}
      </Heading>
      <p className="mt-1 font-serif text-[15px] italic text-stone whitespace-nowrap">
        &ldquo;{founder.nickname}&rdquo; &middot; {founder.title}
      </p>
      <p className="mt-1.5 text-[13px] font-extrabold uppercase tracking-[0.06em] text-forest whitespace-nowrap">
        {founder.focus}
      </p>
    </div>
  );

  return (
    <article>
      {/* Stage: portrait and name card on the ground rule */}
      <div
        className={`relative flex items-end justify-center gap-7 sm:w-fit ${right ? "sm:ml-auto" : ""}`}
      >
        {right ? (
          <>
            {card}
            {portrait}
          </>
        ) : (
          <>
            {portrait}
            {card}
          </>
        )}
        <PencilRule className="absolute inset-x-0 -bottom-[3px] text-pencil" />
      </div>

      {/* Bio, rule, schools */}
      <div className={`mt-20 sm:mt-7 lg:w-1/2 ${right ? "lg:ml-auto" : ""}`}>
        <p className="text-[15px] leading-[1.7] text-near-black/85">{founder.bio}</p>
        <PencilRule className="mt-6 text-pencil" />
        <ul className="mt-5 space-y-3.5">
          {founder.education.map((ed) => (
            <li
              key={ed.school}
              className={`flex items-center gap-3.5 ${right ? "lg:flex-row-reverse lg:text-right" : ""}`}
            >
              {SHOW_SCHOOL_SEALS && (
                <Image
                  src={`/images/seals/${ed.seal}.png`}
                  alt=""
                  width={320}
                  height={320}
                  className="h-11 w-11 shrink-0"
                />
              )}
              <div className="min-w-0">
                <p className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.06em] text-near-black/75 leading-snug">
                  {ed.school}
                </p>
                <p className="text-[13px] text-stone leading-snug">{ed.degree}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={`mt-5 ${right ? "lg:text-right" : ""}`}>
          <a
            href={`mailto:${founder.email}`}
            className="inline-flex items-center min-h-11 text-sm text-forest hover:text-deep-forest transition-colors"
          >
            {founder.email}
          </a>
        </p>
        {founder.bioFootnote && (
          <p className={`mt-2 text-[11px] text-stone leading-relaxed ${right ? "lg:text-right" : ""}`}>
            {founder.bioFootnote}
          </p>
        )}
      </div>
    </article>
  );
}
