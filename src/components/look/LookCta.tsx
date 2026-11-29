"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { track } from "@vercel/analytics";
import { siteConfig } from "@/data/siteConfig";

/**
 * Campaign landing page (/look) calls to action.
 *
 * Every video cut and channel links to the same page with a short tail:
 *   ?v=90 | ?v=full   which cut of the brand film
 *   ?s=linkedin | google | tiktok | email | whitepaper   which channel
 * The tail is passed through to the questionnaire link and recorded as a
 * Vercel Analytics custom event, so visits and clicks can be counted by cut
 * and channel. Values are clamped to short slugs; nothing else is read.
 */

type Variant = "hero" | "card" | "booking";

const variantClass: Record<Variant, string> = {
  hero:
    "inline-flex items-center justify-center min-h-12 rounded-sm bg-white px-8 py-3 text-base font-medium text-deep-forest transition-colors hover:bg-warm-gray",
  card:
    "flex w-full items-center justify-center min-h-12 rounded-sm bg-forest px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-deep-forest",
  booking:
    "inline-flex items-center justify-center min-h-11 rounded-sm bg-forest px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-deep-forest",
};

const variantLabel: Record<Variant, string> = {
  hero: "See Where You Stand",
  card: "Start Now",
  booking: "Pick a Time",
};

function slug(value: string | null): string {
  return (value ?? "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 32);
}

function useCampaign() {
  const params = useSearchParams();
  return { v: slug(params.get("v")), s: slug(params.get("s")) };
}

function questionnaireHref(v: string, s: string): string {
  const query = new URLSearchParams({ via: "look" });
  if (v) query.set("v", v);
  if (s) query.set("s", s);
  return `/get-started?${query.toString()}`;
}

function CtaLink({ variant, v, s }: { variant: Variant; v: string; s: string }) {
  const onClick = () => track("Look CTA", { cta: variant, v: v || "none", s: s || "none" });

  if (variant === "booking") {
    return (
      <a
        href={siteConfig.bookingsUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={variantClass.booking}
      >
        {variantLabel.booking}
      </a>
    );
  }

  return (
    <Link href={questionnaireHref(v, s)} onClick={onClick} className={variantClass[variant]}>
      {variantLabel[variant]}
    </Link>
  );
}

function CampaignCta({ variant }: { variant: Variant }) {
  const { v, s } = useCampaign();
  return <CtaLink variant={variant} v={v} s={s} />;
}

/** Static version rendered until the search params are available. */
export function LookCtaFallback({ variant }: { variant: Variant }) {
  return <CtaLink variant={variant} v="" s="" />;
}

export default function LookCta({ variant }: { variant: Variant }) {
  return <CampaignCta variant={variant} />;
}

/** Records one visit per page load, tagged with the cut and channel. */
export function LookVisit() {
  const { v, s } = useCampaign();
  useEffect(() => {
    track("Look Visit", { v: v || "none", s: s || "none" });
  }, [v, s]);
  return null;
}
