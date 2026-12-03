// Value -> label maps for the plain-language recap on the completion screen.
// Recap only ever echoes the client's own selections back to them verbatim -
// no scoring or interpretation.
export const PRIORITIES_LABELS: Record<string, string> = {
  retire_comfortably: "Retire comfortably and on my own timeline",
  retire_early: "Retire early or step back from full-time work",
  education: "Children's education funding",
  home: "Buying or upgrading a home",
  second_home: "Buying a second home or investment property",
  business: "Starting or investing in a business",
  charity: "Charitable giving",
  inheritance_to_kids: "Leaving a meaningful inheritance to my children",
  caregiving: "Caring for aging parents or other family",
  other: "Other",
};

export const TIME_HORIZON_LABELS: Record<string, string> = {
  lt_3: "Less than 3 years",
  "3_5": "3–5 years",
  "5_10": "5–10 years",
  "10_20": "10–20 years",
  gt_20: "20+ years",
};

export const SECTION_ORDER = [
  "consent",
  "welcome",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "q1",
  "q2",
  "q3",
  "complete",
] as const;
export type StepId = (typeof SECTION_ORDER)[number];

export type IntakePath = "quick" | "full";

export interface PathStep {
  id: StepId;
  /** Short label for the pinned progress tracker. */
  short: string;
  /** Rough minutes for this step, summed into "About N min left". */
  minutes: number;
}

/**
 * The two ways through the questionnaire. Both collect every input the risk
 * score uses (the nine tolerance items, the seven situation inputs and date
 * of birth), so the same answers give the same result on either path. The
 * quick path simply leaves out everything the score doesn't use beyond a
 * few basics.
 */
export const INTAKE_PATHS: Record<IntakePath, { label: string; steps: PathStep[] }> = {
  quick: {
    label: "Quick Risk Check",
    steps: [
      { id: "q1", short: "The Basics", minutes: 1 },
      { id: "q2", short: "Your Finances", minutes: 2 },
      { id: "q3", short: "Your Comfort With Risk", minutes: 2 },
    ],
  },
  full: {
    label: "Full Financial Profile",
    steps: [
      { id: "1", short: "Details", minutes: 2 },
      { id: "2", short: "Income", minutes: 2 },
      { id: "3", short: "Assets", minutes: 3 },
      { id: "4", short: "Goals", minutes: 2 },
      { id: "5", short: "Background", minutes: 2 },
      { id: "6", short: "Risk", minutes: 2 },
      { id: "7", short: "Preferences", minutes: 2 },
    ],
  },
};

export function pathMinutes(path: IntakePath): number {
  return INTAKE_PATHS[path].steps.reduce((sum, s) => sum + s.minutes, 0);
}

/**
 * Plain-language "why we ask" notes for the quick path, one per step. They
 * explain what each group of questions measures and how much it counts.
 * They never show or hint at the visitor's own result.
 */
export const QUICK_WHY: Record<string, { heading: string; body: string }> = {
  q1: {
    heading: "Why your age matters",
    body:
      "Time carries 20% of your result. The more years your money has to recover from a downturn, the more risk it can reasonably absorb, so your date of birth counts.",
  },
  q2: {
    heading: "Why we ask about your finances",
    body:
      "These seven questions carry 20%. They measure how much risk you can afford to take, which isn't always the same as how much you'd like to take.",
  },
  q3: {
    heading: "Why these questions carry the most weight",
    body:
      "These nine questions carry 60%. They measure how you'd actually feel and act in a real downturn. There are no right answers; honest ones protect you from yourself.",
  },
};

export const SECTION_META: Record<string, { title: string; subtitle: string }> = {
  q1: {
    title: "The Basics",
    subtitle: "Just enough to stay in touch and to factor in your age.",
  },
  q2: {
    title: "Your Finances",
    subtitle: "Rough answers are fine. We'll firm up the details together if we work together.",
  },
  q3: {
    title: "Your Comfort With Risk",
    subtitle:
      "Most people overestimate how much risk they want when markets are calm and underestimate it when markets fall. Answer for how you'd really react.",
  },
  "1": {
    title: "Your Details",
    subtitle: "Basic information so we can stay in touch and tailor our planning to your life stage.",
  },
  "2": {
    title: "Career & Income",
    subtitle:
      "Your career shapes income stability, benefits, and often the kind of planning that will move the needle for you.",
  },
  "3": {
    title: "Your Financial Picture",
    subtitle:
      "Approximate figures are perfectly fine. We'll firm these up together — what matters here is the shape of things.",
  },
  "4": {
    title: "Your Goals & Time Horizon",
    subtitle:
      "What are you actually investing for? Specifics help us match dollars to goals rather than chasing returns in the abstract.",
  },
  "5": {
    title: "Your Investing Background",
    subtitle: "This helps us know how much to explain, what to skip, and where you'd like to learn more.",
  },
  "6": {
    title: "How You Think About Risk",
    subtitle:
      "There are no right or wrong answers — we're trying to find the portfolio you can live with through good markets and bad. Most people overestimate how much risk they want when markets are calm and underestimate it when markets fall. Honest answers here protect you from yourself.",
  },
  "7": {
    title: "How You'd Like to Work With Us",
    subtitle: "Final stretch — this helps us match the rhythm and style of our relationship to your preferences.",
  },
};
