"use client";

import { PRIORITIES_LABELS, TIME_HORIZON_LABELS } from "@/data/get-started-meta";
import { siteConfig } from "@/data/siteConfig";
import { IntakeData, getArr, getStr } from "./fields";

export default function CompletionStep({ data }: { data: IntakeData }) {
  const firstName = getStr(data, "first_name") || "there";
  const rawPriorities = getArr(data, "priorities");
  const priorities = rawPriorities.map((v) => PRIORITIES_LABELS[v] || v);
  const topGoal = rawPriorities.length > 0 ? PRIORITIES_LABELS[rawPriorities[0]] || rawPriorities[0] : "";
  const timeHorizon = TIME_HORIZON_LABELS[getStr(data, "time_horizon")];
  const majorExpenditures = getStr(data, "major_expenditures").trim();

  const hasRecap = priorities.length > 0 || topGoal || timeHorizon || majorExpenditures;

  return (
    <div>
      <h2 className="text-[26px] sm:text-[30px] font-serif tracking-[-0.5px] text-near-black leading-tight">
        Thank you, {firstName}.
      </h2>
      <p className="mt-3 text-sm text-stone leading-relaxed max-w-[56ch]">
        We&rsquo;ve received your answers.
      </p>

      <StatementsInvite />

      {hasRecap && <p className="mt-8 text-sm text-stone">Here&rsquo;s a quick recap of what you told us.</p>}

      {hasRecap && (
        <div className="mt-3 rounded-sm border border-near-black/10 bg-warm-gray/50 p-5 space-y-3 text-sm text-near-black">
          {priorities.length > 0 && (
            <p>
              <span className="font-medium">Priorities (in order of importance):</span> {priorities.join(", ")}
            </p>
          )}
          {topGoal && (
            <p>
              <span className="font-medium">Most important goal:</span> {topGoal}
            </p>
          )}
          {timeHorizon && (
            <p>
              <span className="font-medium">Time horizon:</span> {timeHorizon}
            </p>
          )}
          {majorExpenditures && (
            <p>
              <span className="font-medium">Upcoming major expenditures:</span> {majorExpenditures}
            </p>
          )}
        </div>
      )}

      <h3 className="mt-8 text-base font-medium text-near-black">What happens next</h3>
      <div className="mt-4 space-y-3 text-sm text-near-black leading-relaxed max-w-[56ch]">
        <p>
          We&rsquo;ll review your responses to determine whether we&rsquo;re likely to be a good fit for one
          another. You&rsquo;ll hear from us either way within two business days.
        </p>
        <p>
          If it looks like a fit, we&rsquo;ll be in touch to begin onboarding. From there, you&rsquo;d receive two
          separate items from us: an account-opening invitation, and the wealth management agreement to review
          and e-sign.
        </p>
        <p>Our Form ADV brochure is provided and acknowledged as part of account opening.</p>
      </div>
    </div>
  );
}

/**
 * Optional statement upload, offered on both paths once the answers are in.
 * The link is the firm's secure SharePoint request-files folder; files go
 * straight there and never pass through this site.
 */
function StatementsInvite() {
  return (
    <section
      data-testid="statements-invite"
      className="mt-8 rounded-sm border border-forest/40 bg-forest-10 p-6"
      aria-labelledby="statements-heading"
    >
      <p className="text-[11px] font-semibold uppercase tracking-wide text-forest">
        One last step · Optional
      </p>
      <h3 id="statements-heading" className="mt-2 text-[20px] font-serif tracking-[-0.3px] text-near-black">
        Share a few statements for a <em>bespoke</em> review
      </h3>
      <p className="mt-3 text-sm text-near-black leading-relaxed max-w-[56ch]">
        A few recent statements let us review your holdings, what you&rsquo;re paying in expenses, and how well
        your current mix fits the risk tolerance you&rsquo;ve just measured. The more you share, the more we have
        to analyze, and the more comprehensive the review and proposal we can put in front of you to consider.
      </p>
      <ul className="mt-4 space-y-1.5 text-sm text-near-black list-disc pl-5">
        <li>Brokerage and IRA statements</li>
        <li>401(k), 403(b) or other workplace plan statements</li>
        <li>Anything else you&rsquo;d like us to look at</li>
      </ul>
      <a
        href={siteConfig.secureUploadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center justify-center min-h-11 px-6 text-sm font-medium text-white bg-forest rounded-sm hover:bg-deep-forest transition-colors"
      >
        Share statements securely
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <p className="mt-3 text-xs text-stone leading-relaxed max-w-[56ch]">
        Files go straight to a private Reciprocal Wealth, LLC folder that only we can open; it will ask for your
        name so we can match them to you. Feel free to black out account numbers first. We don&rsquo;t need them
        for the review.
      </p>
    </section>
  );
}
