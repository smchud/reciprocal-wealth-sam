/**
 * Answer options shared by the Full Financial Profile, the Quick Risk Check,
 * the founders' PDF and the CRM note. One copy keeps the wording and value
 * codes identical everywhere, so the same answers always give the same
 * result. Ranges are mutually exclusive and collectively exhaustive: no
 * boundary value fits two buckets. Value codes never change, so scoring and
 * stored answers are unaffected by label edits.
 */

export const MARITAL_OPTIONS = [
  { value: "single", label: "Single" },
  { value: "married", label: "Married or domestic partnership" },
  { value: "divorced", label: "Divorced or separated" },
  { value: "widowed", label: "Widowed" },
  { value: "no_say", label: "Prefer not to say" },
];

export const INCOME_RANGE_OPTIONS = [
  { value: "lt_200", label: "Under $200,000" },
  { value: "200_350", label: "$200,000 – $349,999" },
  { value: "350_500", label: "$350,000 – $499,999" },
  { value: "500_750", label: "$500,000 – $749,999" },
  { value: "750_1M", label: "$750,000 – $999,999" },
  { value: "gt_1M", label: "$1,000,000 or more" },
];

export const INCOME_STABILITY_OPTIONS = [
  { value: "very_stable", label: "Very stable — predictable pay, secure job" },
  { value: "mostly_stable", label: "Mostly stable — base pay is reliable; bonus or equity varies" },
  { value: "variable", label: "Variable — tied to markets or business results" },
  { value: "uncertain", label: "Uncertain — a major change is coming" },
];

export const INVESTABLE_ASSETS_OPTIONS = [
  { value: "lt_500k", label: "Under $500,000" },
  { value: "500k_1M", label: "$500,000 – $999,999" },
  { value: "1M_2.5M", label: "$1,000,000 – $2,499,999" },
  { value: "2.5M_5M", label: "$2,500,000 – $4,999,999" },
  { value: "5M_10M", label: "$5,000,000 – $9,999,999" },
  { value: "gt_10M", label: "$10,000,000 or more" },
];

export const EMERGENCY_FUND_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "partial", label: "Partially" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not Sure" },
];

export const SAVINGS_RATE_OPTIONS = [
  { value: "lt_5", label: "Less than 5%" },
  { value: "5_10", label: "5% to 9%" },
  { value: "10_20", label: "10% to 19%" },
  { value: "20_30", label: "20% to 29%" },
  { value: "gt_30", label: "30% or more" },
  { value: "retired", label: "Retired — drawing rather than saving" },
  // Not in the score's savings map, so it counts as neutral, like a blank.
  { value: "unsure", label: "Not Sure" },
];

export const TIME_HORIZON_OPTIONS = [
  { value: "lt_3", label: "In less than 3 years" },
  { value: "3_5", label: "In 3 to 4 years" },
  { value: "5_10", label: "In 5 to 9 years" },
  { value: "10_20", label: "In 10 to 19 years" },
  { value: "gt_20", label: "In 20 years or more" },
];

export const RETIRE_HORIZON_OPTIONS = [
  { value: "already", label: "Already retired" },
  { value: "lt_5", label: "In less than 5 years" },
  { value: "5_15", label: "In 5 to 14 years" },
  { value: "15_25", label: "In 15 to 24 years" },
  { value: "gt_25", label: "In 25 years or more" },
  { value: "never", label: "I don't plan to fully retire" },
];

export const EQUITY_PCT_OPTIONS = [
  { value: "lt_10", label: "Less than 10%" },
  { value: "10_25", label: "10% to 24%" },
  { value: "25_50", label: "25% to 49%" },
  { value: "gt_50", label: "50% or more" },
];

export const INHERITANCE_MAGNITUDE_OPTIONS = [
  { value: "lt_250k", label: "Under $250,000" },
  { value: "250k_1M", label: "$250,000 – $999,999" },
  { value: "1M_5M", label: "$1,000,000 – $4,999,999" },
  { value: "gt_5M", label: "$5,000,000 or more" },
  { value: "unknown", label: "Don't know / prefer not to say" },
];

export const CHARITABLE_GIVING_OPTIONS = [
  { value: "none", label: "None at the moment" },
  { value: "lt_5k", label: "Under $5,000" },
  { value: "5k_25k", label: "$5,000 – $24,999" },
  { value: "25k_100k", label: "$25,000 – $99,999" },
  { value: "gt_100k", label: "$100,000 or more" },
];

/** value -> label, for the PDF and CRM label maps. */
export function labelMap(options: { value: string; label: string }[]): Record<string, string> {
  return Object.fromEntries(options.map((o) => [o.value, o.label]));
}
