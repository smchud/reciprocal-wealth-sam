/**
 * Answer options shared by the Full Financial Profile sections and the
 * Quick Risk Check. Keeping one copy means both paths ask the scored
 * questions with identical wording and value codes, so the same answers
 * always give the same result.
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
  { value: "750_1M", label: "$750,000 – $1,000,000" },
  { value: "gt_1M", label: "Over $1,000,000" },
];

export const INCOME_STABILITY_OPTIONS = [
  { value: "very_stable", label: "Very stable — predictable salary, secure employment" },
  { value: "mostly_stable", label: "Mostly stable — base is reliable, bonus/equity varies" },
  { value: "variable", label: "Variable — significantly tied to market or business performance" },
  { value: "uncertain", label: "Uncertain — anticipating a major change" },
];

export const INVESTABLE_ASSETS_OPTIONS = [
  { value: "lt_500k", label: "Under $500,000" },
  { value: "500k_1M", label: "$500,000 – $1,000,000" },
  { value: "1M_2.5M", label: "$1,000,000 – $2,500,000" },
  { value: "2.5M_5M", label: "$2,500,000 – $5,000,000" },
  { value: "5M_10M", label: "$5,000,000 – $10,000,000" },
  { value: "gt_10M", label: "Over $10,000,000" },
];

export const EMERGENCY_FUND_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "partial", label: "Partially" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

export const SAVINGS_RATE_OPTIONS = [
  { value: "lt_5", label: "Less than 5%" },
  { value: "5_10", label: "5–10%" },
  { value: "10_20", label: "10–20%" },
  { value: "20_30", label: "20–30%" },
  { value: "gt_30", label: "More than 30%" },
  { value: "retired", label: "Retired — drawing rather than saving" },
];

export const TIME_HORIZON_OPTIONS = [
  { value: "lt_3", label: "Less than 3 years" },
  { value: "3_5", label: "3–5 years" },
  { value: "5_10", label: "5–10 years" },
  { value: "10_20", label: "10–20 years" },
  { value: "gt_20", label: "20+ years" },
];
