import type { Metadata } from "next";
import StippleEdge from "@/components/shared/StippleEdge";

const description =
  "Reciprocal Wealth, LLC's Table of Fees for Services — a supplemental disclosure to our Form ADV Part 2A.";

export const metadata: Metadata = {
  title: "Fee Schedule",
  alternates: { canonical: "/fee-schedule" },
  description,
  openGraph: { title: "Fee Schedule", description, images: ["/images/og-default.png"] },
};

const heading = "mt-10 text-lg font-medium text-near-black tracking-[-0.2px]";
const firstHeading = "text-lg font-medium text-near-black tracking-[-0.2px]";

// Verbatim content from "Table of Fees for Services" (FeeTable_ReciprocalWealth_20260609),
// the firm's supplemental disclosure to Form ADV Part 2A. The source document
// spells the firm "Advisor"; per the site's adviser/advisor convention it is
// rendered as "Adviser" here.
// Each range is split into its two halves so a narrow screen can only break
// it before "to" (never leaving a lone figure on its own line).
const AUM_TIERS = [
  { from: "$0.01", to: "to $312,500", annual: "1.20%", monthly: "0.10%" },
  { from: "$312,500.01", to: "to $625,000", annual: "1.08%", monthly: "0.09%" },
  { from: "$625,000.01", to: "to $1,250,000", annual: "0.96%", monthly: "0.08%" },
  { from: "$1,250,000.01", to: "to $2,500,000", annual: "0.84%", monthly: "0.07%" },
  { from: "$2,500,000.01", to: "to $5,000,000", annual: "0.72%", monthly: "0.06%" },
  { from: "$5,000,000.01", to: "to $10,000,000", annual: "0.60%", monthly: "0.05%" },
  { from: "$10,000,000.01", to: "to $20,000,000", annual: "0.48%", monthly: "0.04%" },
  { from: "$20,000,000.01", to: "to $40,000,000", annual: "0.36%", monthly: "0.03%" },
  { from: "$40,000,000.01", to: "and Above", annual: "0.24%", monthly: "0.02%" },
];

const ZERO_ADVISOR_FEES = [
  "Hourly Fee",
  "Subscription Fee",
  "Fixed Fee",
  "Commissions to the Adviser",
  "Performance-based fees",
  "Other",
];

const ZERO_THIRD_PARTY_FEES = ["Third Party Money Management Fee", "Robo-Adviser Fee"];

const ADDITIONAL_COSTS = [
  { cost: "Brokerage Fees", applies: "Yes", paidTo: "Custodian" },
  { cost: "Commissions", applies: "No", paidTo: "N/A" },
  { cost: "Custodian Fees", applies: "Yes", paidTo: "Custodian" },
  { cost: "Mark-ups", applies: "No", paidTo: "N/A" },
  {
    cost: "Mutual Fund/ETF Fees and Expenses",
    applies: ["Mutual Funds: Yes", "ETFs: Yes"],
    paidTo: ["Mutual Fund Company", "ETF Company"],
  },
];

type Cell = string | string[];

/** One value per line, each kept whole. */
function CellText({ value }: { value: Cell }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.map((v) => (
        <span key={v} className="block whitespace-nowrap">
          {v}
        </span>
      ))}
    </>
  );
}

/**
 * A table from `md` up; below that, each row becomes its own block (first
 * column as the title, the rest as label/value pairs) so nothing is cut off
 * or squeezed into a word per line on a phone. Wording is identical.
 */
function FeeTable({ columns, rows }: { columns: string[]; rows: Cell[][] }) {
  return (
    <>
      <table className="hidden md:table w-full border-collapse text-sm border border-near-black/8">
        <thead>
          <tr className="bg-card text-left">
            {columns.map((c, i) => (
              <th key={c} className={`${thClass} ${i > 0 && c.length <= 12 ? "whitespace-nowrap" : ""}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={String(row[0])} className="border-b border-near-black/8 align-top">
              {row.map((cell, i) => (
                <td key={i} className={`${tdClass} ${i === 0 ? "text-near-black" : ""}`}>
                  <CellText value={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="md:hidden border-y border-near-black/8 divide-y divide-near-black/8">
        <p className="py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-stone">{columns[0]}</p>
        {rows.map((row) => (
          <div key={String(row[0])} className="py-3">
            <p className="text-near-black">
              <CellText value={row[0]} />
            </p>
            <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[13px]">
              {row.slice(1).map((cell, i) => (
                <div key={i} className="contents">
                  <dt className="text-stone/80">{columns[i + 1]}</dt>
                  <dd className="text-right">
                    <CellText value={cell} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}

const thClass = "py-3 px-4 font-medium text-near-black text-left";
const tdClass = "py-3 px-4";

export default function FeeSchedule() {
  return (
    <>
      <section className="relative bg-deep-forest py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-[640px]">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-forest-50 mb-4">
              Legal
            </span>
            <h1 className="font-serif text-[32px] md:text-[36px] tracking-[-0.5px] text-white leading-tight">
              Fee Schedule
            </h1>
            <p className="mt-5 text-sm text-white/55">Effective: June 9, 2026</p>
          </div>
        </div>
        <StippleEdge />
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[720px] px-6 text-sm text-stone leading-relaxed">
          <h2 className={firstHeading}>Table of Fees for Services</h2>
          <div className="mt-4 space-y-4">
            <p>
              Reciprocal Wealth, LLC (CRD# 342207) (the &ldquo;Adviser&rdquo;)
              provides this Table of Fees for Services as a supplemental
              disclosure to its Form ADV Part 2A (&ldquo;Disclosure
              Brochure&rdquo;). Please reference Items 4 and 5 of the
              Disclosure Brochure, which contains important details about the
              Adviser&rsquo;s services and fees. Fees are negotiable at the
              sole discretion of the Adviser. The fees below will only apply
              to you when you request the services listed.
            </p>
          </div>

          <h2 className={heading}>Fees Charged by Adviser</h2>
          <div className="mt-4 space-y-4">
            <p>
              <strong className="text-near-black font-medium">
                Assets Under Management Fee
              </strong>{" "}
              — charged monthly in arrears for Financial Planning Services and
              Portfolio Management for Individuals and/or Small Businesses.
            </p>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-sm border border-near-black/8">
              <thead>
                <tr className="bg-deep-forest text-white text-left">
                  <th className="py-3 px-3 sm:px-4 font-medium">
                    <span className="whitespace-nowrap">Assets Under</span>{" "}
                    <span className="whitespace-nowrap">Management ($)</span>
                  </th>
                  <th className="py-3 px-3 sm:px-4 font-medium">
                    <span className="whitespace-nowrap">Annual</span>{" "}
                    <span className="whitespace-nowrap">Rate (%)</span>
                  </th>
                  <th className="py-3 px-3 sm:px-4 font-medium">
                    <span className="whitespace-nowrap">Monthly</span>{" "}
                    <span className="whitespace-nowrap">Rate (%)</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {AUM_TIERS.map((tier, i) => (
                  <tr
                    key={tier.from}
                    className={`border-b border-near-black/8 ${i % 2 === 1 ? "bg-card" : ""}`}
                  >
                    <td className="py-3 px-3 sm:px-4 text-near-black">
                      <span className="whitespace-nowrap">{tier.from}</span>{" "}
                      <span className="whitespace-nowrap">{tier.to}</span>
                    </td>
                    <td className="py-3 px-3 sm:px-4">{tier.annual}</td>
                    <td className="py-3 px-3 sm:px-4">{tier.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <FeeTable
              columns={["Fees Charged by Adviser", "Fee Amount", "Frequency Fee is Charged", "Services"]}
              rows={ZERO_ADVISOR_FEES.map((fee) => [fee, "$0", "N/A", "N/A"])}
            />
          </div>

          <h2 className={heading}>Fees Charged by Third Parties</h2>
          <div className="mt-5">
            <FeeTable
              columns={["Fees Charged by Third Parties", "Fee Amount", "Frequency Fee is Charged", "Services"]}
              rows={ZERO_THIRD_PARTY_FEES.map((fee) => [fee, "$0", "N/A", "N/A"])}
            />
          </div>

          <h2 className={heading}>
            Talk with your Adviser about fees and costs applicable to you
          </h2>
          <div className="mt-4 space-y-4">
            <p>Additional fees and costs to discuss with your Adviser:</p>
          </div>
          <div className="mt-5">
            <FeeTable
              columns={["Additional Fees/Costs", "Yes/No", "Paid To"]}
              rows={ADDITIONAL_COSTS.map((row) => [row.cost, row.applies, row.paidTo])}
            />
          </div>
        </div>
      </section>
    </>
  );
}
