import type { Metadata } from "next";
import SectionLabel from "@/components/shared/SectionLabel";
import FounderSpread from "@/components/shared/FounderSpread";
import Fleuron from "@/components/shared/Fleuron";
import StippleEdge from "@/components/shared/StippleEdge";

const description =
  "Built by operators, not salesmen. Meet the founders of Reciprocal Wealth.";

export const metadata: Metadata = {
  title: "Who We Are",
  alternates: { canonical: "/who-we-are" },
  description,
  openGraph: { title: "Who We Are", description, images: ["/images/og-default.png"] },
};

export default function WhoWeAreB() {
  return (
    <>
      <section className="relative bg-deep-forest py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-[640px]">
            <SectionLabel className="text-forest-50 text-[11px] md:text-[11px]">
              Who We Are
            </SectionLabel>
            <h1 className="mt-4 font-serif text-[32px] md:text-[36px] tracking-[-0.5px] text-white leading-tight">
              Built by <span className="italic">operators,</span> not salesmen.
            </h1>
          </div>
        </div>
        <StippleEdge />
      </section>

      <section className="pt-24 pb-20 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <FounderSpread headingLevel="h2" />
          <Fleuron className="mt-20 md:mt-24" />
        </div>
      </section>
    </>
  );
}
