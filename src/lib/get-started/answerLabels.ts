import {
  labelMap,
  CHARITABLE_GIVING_OPTIONS,
  EMERGENCY_FUND_OPTIONS,
  EQUITY_PCT_OPTIONS,
  INCOME_RANGE_OPTIONS,
  INCOME_STABILITY_OPTIONS,
  INHERITANCE_MAGNITUDE_OPTIONS,
  INVESTABLE_ASSETS_OPTIONS,
  MARITAL_OPTIONS,
  RETIRE_HORIZON_OPTIONS,
  SAVINGS_RATE_OPTIONS,
  TIME_HORIZON_OPTIONS,
} from "@/data/get-started-options";

/**
 * Human-readable question text and option labels for the founders' PDF
 * summary. Mirrors the copy in src/components/get-started/Section*.tsx -
 * kept as a separate lookup here (rather than importing from the client
 * components) so this module stays server-only and lean for PDF rendering.
 */

export interface FieldMeta {
  label: string;
  options?: Record<string, string>;
}

const industryOptions: Record<string, string> = {
  medicine: "Medicine / Healthcare",
  law: "Law",
  technology: "Technology",
  biotech: "Biotech / Pharma",
  cpg: "Consumer Packaged Goods",
  finance: "Finance / Banking",
  consulting: "Consulting / Professional Services",
  real_estate: "Real Estate",
  education: "Education",
  government: "Government / Public Sector",
  retail: "Retail",
  entertainment: "Entertainment",
  na_retired: "N/A — Retired",
  na_homemaker: "N/A — Homemaker",
  other: "Other",
};

const educationOptions: Record<string, string> = {
  hs: "High school",
  associate: "Associate degree",
  bachelor: "Bachelor's degree",
  master: "Master's degree",
  professional: "Professional degree (JD, MD, etc.)",
  doctorate: "Doctorate",
  na: "N/A",
};

const likert5: Record<string, string> = {
  "1": "Strongly disagree",
  "2": "Disagree",
  "3": "Neutral",
  "4": "Agree",
  "5": "Strongly agree",
};

export const FIELD_META: Record<string, FieldMeta> = {
  intake_path: {
    label: "Questionnaire path",
    options: { quick: "Quick Risk Check", full: "Full Financial Profile" },
  },

  // Section 1
  first_name: { label: "First name" },
  middle_name: { label: "Middle name" },
  last_name: { label: "Last name" },
  preferred_name: { label: "Preferred name" },
  dob: { label: "Date of birth" },
  email: { label: "E-mail" },
  phone_type: { label: "Phone type" },
  phone: { label: "Phone" },
  address_street: { label: "Street address" },
  address_city: { label: "City" },
  address_state: { label: "State" },
  address_zip: { label: "ZIP" },
  address_country: { label: "Country" },
  marital_status: {
    label: "Marital / partnership status",
    options: labelMap(MARITAL_OPTIONS),
  },
  partner_first_name: { label: "Partner first name" },
  partner_middle_name: { label: "Partner middle name" },
  partner_last_name: { label: "Partner last name" },
  partner_preferred_name: { label: "Partner preferred name" },
  partner_dob: { label: "Partner date of birth" },
  partner_email: { label: "Partner e-mail" },
  partner_phone: { label: "Partner phone" },
  partner_coclient: {
    label: "Will partner be a co-client?",
    options: { yes: "Yes — joint clients", no: "No — sole client" },
  },
  has_children: {
    label: "Children or other dependents",
    options: {
      none: "None and no plans to have any in the next few years",
      planning: "None, but plan to have in the next few years",
      yes_private: "Yes, but do not want to share their details",
      yes: "Yes and I'd like to share their details",
    },
  },
  hobbies: {
    label: "Hobbies & passions",
    options: {
      golf: "Golf",
      travel: "Travel",
      dining: "Dining Out",
      exercise: "Exercise",
      live_entertainment: "Live Entertainment (music, sports, theater)",
      other: "Other",
    },
  },
  hobbies_other: { label: "Hobbies — other, specified" },
  life_stage: {
    label: "Life stage",
    options: {
      building: "Building wealth",
      established: "Established",
      preretirement: "Pre-retirement",
      retired: "Already retired",
    },
  },

  // Section 2
  occupation: { label: "Occupation / job title" },
  employer: { label: "Current employer" },
  industry: { label: "Industry", options: industryOptions },
  education: { label: "Highest level of education", options: educationOptions },
  partner_occupation: { label: "Partner occupation / job title" },
  partner_employer: { label: "Partner current employer" },
  partner_industry: { label: "Partner industry", options: industryOptions },
  partner_education: { label: "Partner highest level of education", options: educationOptions },
  income_sources: {
    label: "Household income source(s)",
    options: {
      salary: "Salary (W-2)",
      salary_bonus: "Annual bonus",
      equity: "Significant equity comp (RSUs, options, ESPP)",
      self_employed: "Self-employment (1099)",
      business_owner: "Business ownership — distributions or K-1",
      carry: "Carried interest or deferred compensation",
      retired: "Retired — drawing from portfolio / pension / Social Security",
      other: "Other",
    },
  },
  income_sources_other: { label: "Income source — other, specified" },
  equity_pct: {
    label: "% of compensation as equity",
    options: labelMap(EQUITY_PCT_OPTIONS),
  },
  income_range: {
    label: "Approximate household annual income (pre-tax)",
    options: labelMap(INCOME_RANGE_OPTIONS),
  },
  income_stability: {
    label: "Expected income stability over the next 5 years",
    options: labelMap(INCOME_STABILITY_OPTIONS),
  },
  retire_horizon: {
    label: "Expected time until stopping full-time work",
    options: labelMap(RETIRE_HORIZON_OPTIONS),
  },

  // Section 3
  investable_assets: {
    label: "Approximate investable assets",
    options: labelMap(INVESTABLE_ASSETS_OPTIONS),
  },
  assets_other_specify: { label: "Assets — 'Other', specified" },
  liab_mortgage: { label: "Liability — mortgage" },
  liab_student: { label: "Liability — student loans" },
  liab_auto: { label: "Liability — auto / personal loans" },
  liab_cc: { label: "Liability — credit card debt" },
  emergency_fund: {
    label: "3–6 months of expenses in cash?",
    options: labelMap(EMERGENCY_FUND_OPTIONS),
  },
  cash_balance: { label: "Approximate current cash balance" },
  savings_rate_pretax: {
    label: "% of pre-tax household income saved for retirement annually",
    options: labelMap(SAVINGS_RATE_OPTIONS),
  },
  savings_rate_posttax: {
    label: "% of after-tax household income saved annually",
    options: labelMap(SAVINGS_RATE_OPTIONS),
  },
  inheritance: {
    label: "Anticipating a meaningful inheritance/gift?",
    options: {
      yes_10: "Yes — within 10 years",
      yes_later: "Yes — 10+ years out",
      possible: "Possibly, uncertain",
      no: "No",
      no_say: "Prefer not to say",
    },
  },
  inheritance_magnitude: {
    label: "Approximate inheritance magnitude",
    options: labelMap(INHERITANCE_MAGNITUDE_OPTIONS),
  },

  // Section 4
  priorities: {
    label: "Priorities",
    options: {
      retire_comfortably: "Retire comfortably",
      retire_early: "Retire early",
      education: "Children's education funding",
      home: "Buying or upgrading a home",
      second_home: "Second home / investment property",
      business: "Starting or investing in a business",
      charity: "Charitable giving",
      inheritance_to_kids: "Leaving inheritance to children",
      caregiving: "Caring for aging parents/family",
      other: "Other",
    },
  },
  priorities_other: { label: "Priorities — other, specified" },
  time_horizon: {
    label: "Time horizon to draw on investments",
    options: labelMap(TIME_HORIZON_OPTIONS),
  },
  major_expenditures: { label: "Anticipated major expenditures" },
  nonprofit_involvement: { label: "Non-profit involvement" },
  charitable_giving: {
    label: "Approximate annual charitable giving",
    options: labelMap(CHARITABLE_GIVING_OPTIONS),
  },

  // Section 5
  experience: {
    label: "Investing experience",
    options: {
      beginner: "Beginner",
      some: "Some experience",
      experienced: "Experienced",
      sophisticated: "Sophisticated",
    },
  },
  self_confidence: { label: "Confidence managing investments themselves (1–5)" },
  advisor_expectations: { label: "What they're looking for from an advisor" },
  instruments: {
    label: "Instruments owned/used",
    options: {
      index: "Index funds / ETFs",
      stocks: "Individual stocks",
      bonds: "Bonds or bond funds",
      mutual: "Mutual funds (actively managed)",
      real_estate: "Real estate / REITs",
      options: "Options or other derivatives",
      pe_vc_hf: "Private equity / VC / hedge funds",
      crypto: "Cryptocurrency",
      cef: "Closed-end funds (CEFs)",
      none: "None of the above",
    },
  },
  checking_frequency: {
    label: "How often they check account values",
    options: {
      multi_daily: "Multiple times a day",
      daily: "Daily",
      weekly: "Weekly",
      monthly: "Monthly",
      quarterly: "Quarterly",
      annually: "Annually or less",
    },
  },
  involvement: {
    label: "Desired involvement in decisions",
    options: {
      hands_off: "Hands-off",
      informed: "Informed but delegated",
      collaborative: "Collaborative",
      hands_on: "Hands-on",
    },
  },
  prior_advisor: {
    label: "Who was managing these assets before",
    options: {
      self: "Self-managed",
      another_advisor: "Another advisor/firm",
      robo: "Robo-advisor",
      family: "Family member or friend",
      other: "Other",
    },
  },
  prior_advisor_name: { label: "Prior advisor's business name" },
  prior_advisor_other: { label: "Prior advisor — other, specified" },
  prior_dissatisfaction: {
    label: "Sources of dissatisfaction with prior arrangement",
    options: {
      fees: "Fees / expenses",
      unresponsive: "Unresponsive, poor communication, or inaction",
      underperformance: "Poor performance vs. market",
      poor_planning: "Poor / inadequate financial planning",
      distrust: "Distrust, poor fit, or personality mismatch",
      na: "N/A — no previous advisor",
      other: "Other",
    },
  },

  // Section 6 (raw 1-5 Likert values; label maps below)
  risk_q32: {
    label: "Drawdown-selling trigger",
    options: {
      "1": "$950,000 (a 5% drop)",
      "2": "$900,000 (a 10% drop)",
      "3": "$800,000 (a 20% drop)",
      "4": "$700,000 (a 30% drop)",
      "5": "Wouldn't sell based on short-term losses",
    },
  },
  risk_q33: {
    label: "Preferred hypothetical portfolio",
    options: { "1": "A (lowest risk/return)", "2": "B", "3": "C", "4": "D (highest risk/return)" },
  },
  risk_q34: {
    label: "Reaction to a 20% market drop",
    options: { "1": "Sell", "2": "Sell some", "3": "Do nothing", "4": "Buy more" },
  },
  risk_q36: {
    label: "Volatility tolerance before affecting sleep/work",
    options: { "1": "~5%", "2": "~10%", "3": "~20%", "4": "~30%", "5": "Larger drawdowns wouldn't change behavior" },
  },
  risk_q37_1: { label: "Prefers modest predictable return over volatile higher one", options: likert5 },
  risk_q37_2: { label: "Would invest a windfall within a few months", options: likert5 },
  risk_q37_3: { label: "Sees downturns as opportunities, not threats", options: likert5 },
  risk_q37_4: { label: "Uncomfortable seeing account down 15% from peak", options: likert5 },
  risk_q38: {
    label: "Impact of a forced withdrawal during a downturn",
    options: { "1": "Catastrophic", "2": "Painful but manageable", "3": "Inconvenient", "4": "Not meaningful" },
  },

  // Section 7
  services_desired: {
    label: "Services wanted from a financial adviser",
    options: {
      investment_management: "Investment management",
      financial_retirement_planning: "Financial and/or retirement planning",
      tax_estate_planning: "Tax / estate planning",
      equity_comp: "Equity compensation planning / management",
      exit_planning: "Exit planning for my business",
      philanthropy: "Philanthropy / charitable giving",
      other: "Other",
    },
  },
  services_desired_other: { label: "Services wanted — other, specified" },
  psy_p1: { label: "Judges advisor by performance targets net of fees", options: likert5 },
  psy_p2: { label: "Plan in place > last quarter's return", options: likert5 },
  psy_p3: { label: "Underperforming a benchmark would concern them", options: likert5 },
  psy_p4: { label: "Modest returns + on-track plan = a win", options: likert5 },
  psy_c1: { label: "Prefers advisor only reach out when important", options: likert5 },
  psy_c2: { label: "Regular check-ins build confidence", options: likert5 },
  psy_c3: { label: "Annoyed by frequent contact without news", options: likert5 },
  psy_c4: { label: "Seeing advisor's thinking regularly is part of the value", options: likert5 },
  contact_frequency: {
    label: "Desired contact frequency",
    options: {
      as_needed: "Only when needed / to check in",
      annual: "Annual + as-needed",
      semi: "Twice a year",
      quarterly: "Quarterly",
      frequent: "Monthly or more",
    },
  },
  contact_channel: {
    label: "Preferred communication channel(s)",
    options: { email: "E-mail", phone: "Phone", video: "Video call", in_person: "In person" },
  },
  advisor_qualities: {
    label: "What matters in an advisor relationship (up to 3)",
    options: {
      trust: "Trust and integrity",
      expertise: "Deep technical expertise",
      clarity: "Clear, jargon-free communication",
      proactive: "Proactive outreach",
      responsive: "Responsive",
      tech: "Modern technology",
      aligned: "Aligned values",
      education: "Education",
      holistic: "Holistic view",
    },
  },
  investing_values: {
    label: "Investing values",
    options: {
      tax: "Tax efficiency",
      esg: "ESG / values-aligned",
      exclusions: "Avoid specific industries/companies",
      income: "Steady income",
      none: "None — best risk-adjusted return",
    },
  },
  values_notes: { label: "Investing values — notes" },
  referral_source: {
    label: "How they heard about Reciprocal Wealth",
    options: {
      personal: "Referral — friend/family/colleague",
      professional: "Referral — other professional",
      search: "Online search",
      social: "Social media / article",
      other: "Other",
    },
  },
  referral_name: { label: "Referral name" },
  referral_other: { label: "Referral source — other, specified" },
  other_notes: { label: "Anything else they'd like known" },
};

export function formatValue(fieldName: string, value: unknown): string {
  if (value === undefined || value === null) return "";
  const meta = FIELD_META[fieldName];
  const resolve = (raw: string) => (meta?.options ? meta.options[raw] ?? raw : raw);
  if (Array.isArray(value)) {
    return value.map((v) => resolve(String(v))).join(", ");
  }
  return resolve(String(value));
}

export function fieldLabel(fieldName: string): string {
  return FIELD_META[fieldName]?.label ?? fieldName;
}
