import type { Metadata } from "next";
import { Suspense } from "react";
import FadeIn from "@/components/shared/FadeIn";
import SectionLabel from "@/components/shared/SectionLabel";
import LookCta, { LookCtaFallback, LookVisit } from "@/components/look/LookCta";
import { reciprocityByContract } from "@/data/differentiators";
import { siteConfig } from "@/data/siteConfig";

// Campaign landing page for the brand film's end card (URL and QR code) and
// every paid or social channel. One action: start the questionnaire. Booking
// a call is the secondary path. Kept out of search results and the sitemap:
// it exists for campaign traffic, and the homepage remains the page to index.
const description =
  "Answer a few questions, choose the accounts you would move and add a recent statement. See the strategy that fits your risk tolerance, then open your accounts.";

export const metadata: Metadata = {
  title: "A Second Look",
  alternates: { canonical: "/look" },
  description,
  robots: { index: false, follow: true },
  openGraph: { title: "A Second Look", description, images: ["/images/og-default.png"] },
};

const steps = [
  { number: "01", title: "Answer the Risk Questions", detail: "How You Think About Risk" },
  { number: "02", title: "Choose Your Accounts", detail: "Which Accounts You Would Move" },
  { number: "03", title: "Add a Statement", detail: "So Everything Transfers in One Go" },
];

const answers = [
  {
    number: "01",
    title: "What You Pay Today",
    description: "Your advisory fee and fund expenses, added up and shown in basis points.",
  },
  {
    number: "02",
    title: "How We Would Invest It",
    description:
      "The same money in the strategy that fits your risk tolerance: low-cost ETFs, disciplined rebalancing and tax-loss harvesting.",
  },
  {
    number: "03",
    title: "What You Would Share In",
    description: `${reciprocityByContract.points[0].description} We call it the Participation Right.`,
  },
];

const trust = [
  { title: "Fee-Only Fiduciary", description: "No commissions or product sales. One transparent fee." },
  { title: "Invested Together", description: "Our own money sits in the same strategies as yours." },
  { title: "Held in Your Name", description: "Your accounts sit at Altruist, an independent custodian." },
];

export default function LookPage() {
  return (
    <>
      <Suspense fallback={null}>
        <LookVisit />
      </Suspense>

      {/* Hero */}
      <section className="bg-deep-forest py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">
            <div className="flex-1 max-w-[620px]">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-forest-50 mb-4">
                Thanks for Watching
              </span>
              <h1 className="font-serif text-[40px] md:text-[56px] leading-[1.1] tracking-[-1px] text-white text-balance">
                <span className="italic">Now,</span> a second look at yours.
              </h1>
              <p className="mt-6 text-base md:text-lg text-white/75 leading-relaxed max-w-[560px] text-pretty">
                Answer a few questions, tell us which accounts you would move and add a recent
                statement. You&rsquo;ll see your measured risk tolerance and the strategy that fits it,
                and your account invitation follows within the hour.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <Suspense fallback={<LookCtaFallback variant="hero" />}>
                  <LookCta variant="hero" />
                </Suspense>
                <span className="text-sm font-medium text-forest-50">
                  One Sitting · No Cost · No Obligation
                </span>
              </div>
            </div>

            <div className="w-full lg:max-w-[440px] rounded-sm bg-white p-8 shadow-lg">
              <h2 className="font-serif text-2xl text-near-black">
                One sitting, <span className="italic">three</span> steps.
              </h2>
              <ol className="mt-6 space-y-5">
                {steps.map((step) => (
                  <li key={step.number} className="flex gap-4">
                    <span className="font-serif text-xl font-bold text-forest w-8 flex-shrink-0">
                      {step.number}
                    </span>
                    <span>
                      <span className="block text-base font-medium text-near-black">{step.title}</span>
                      <span className="block mt-0.5 text-sm text-stone">{step.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 rounded-sm bg-forest-10 px-4 py-3 text-sm font-medium text-deep-forest leading-relaxed">
                Then: Your Strategy, Your Fee Comparison and Your Account Invitation
              </p>
              <div className="mt-6">
                <Suspense fallback={<LookCtaFallback variant="card" />}>
                  <LookCta variant="card" />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A Second Look */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <FadeIn className="max-w-[640px] mx-auto text-center">
            <SectionLabel>A Second Look</SectionLabel>
            <h2 className="mt-4 font-serif text-2xl md:text-[32px] tracking-[-0.3px] text-near-black text-balance">
              <span className="italic">Three</span> answers, one sitting.
            </h2>
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {answers.map((answer, i) => (
              <FadeIn
                key={answer.number}
                delay={i * 100}
                className={i > 0 ? "md:border-l md:border-near-black/10 md:pl-8" : ""}
              >
                <span className="font-serif text-xl font-bold text-forest">{answer.number}</span>
                <h3 className="mt-2 text-base font-medium text-near-black">{answer.title}</h3>
                <p className="mt-3 text-sm text-stone leading-relaxed">{answer.description}</p>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="mt-12 pt-8 border-t border-near-black/10">
            <p className="text-xs text-stone leading-relaxed max-w-[760px] mx-auto text-center">
              To qualify, you need at least $25,000 invested with us and three billing periods behind
              you. That&rsquo;s it. The minimum is there only so that no one receives a payment too
              small to matter.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Rather talk first? */}
      <section className="bg-warm-gray py-20 md:py-24">
        <div className="mx-auto max-w-[640px] px-6 text-center">
          <FadeIn>
            <SectionLabel>Rather Talk First?</SectionLabel>
            <h2 className="mt-4 font-serif text-2xl md:text-[32px] tracking-[-0.3px] text-near-black text-balance">
              <span className="italic">Pick</span> twenty minutes with a founder.
            </h2>
            <p className="mt-4 text-sm text-stone max-w-[480px] mx-auto leading-relaxed">
              You&rsquo;ll talk with Jake Lynch or Sam Chud. Bring your questions, and we&rsquo;ll leave you
              with the link to finish whenever you&rsquo;re ready.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <Suspense fallback={<LookCtaFallback variant="booking" />}>
                <LookCta variant="booking" />
              </Suspense>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center min-h-11 text-sm text-near-black hover:text-forest transition-colors"
              >
                Or call {siteConfig.phone}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Trust */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {trust.map((item, i) => (
            <FadeIn key={item.title} delay={i * 100} className="border-t-2 border-forest pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-forest">{item.title}</h3>
              <p className="mt-3 text-sm text-stone leading-relaxed">{item.description}</p>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
