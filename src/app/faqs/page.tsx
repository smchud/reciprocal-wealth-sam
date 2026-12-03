import type { Metadata } from "next";
import FadeIn from "@/components/shared/FadeIn";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { faqs } from "@/data/faqs";
import StippleEdge from "@/components/shared/StippleEdge";

const description =
  "Answers to the questions we hear most often about working with Reciprocal Wealth.";

export const metadata: Metadata = {
  title: "FAQs",
  alternates: { canonical: "/faqs" },
  description,
  openGraph: { title: "FAQs", description, images: ["/images/og-default.png"] },
};

export default function FAQsB() {
  return (
    <>
      <section className="relative bg-deep-forest py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-[640px]">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-forest-50 mb-4">
              FAQs
            </span>
            <h1 className="font-serif text-[32px] md:text-[36px] tracking-[-0.5px] text-white leading-tight">
              Answers to questions we hear often
            </h1>
          </div>
        </div>
        <StippleEdge />
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-[720px] mx-auto">
            <FadeIn>
              <FAQAccordion faqs={faqs} />
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
