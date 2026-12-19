export interface Founder {
  name: string;
  nickname: string;
  title: string;
  focus: string;
  email: string;
  phone: string;
  image: string;
  bio: string;
  /** Small-print citation rendered at the bottom of the bio card (e.g. the Barron's ranking methodology). */
  bioFootnote?: string;
  education: string[];
}

/**
 * Content pulled verbatim from "2026.07.15 - RW - Firm Overview -
 * Introduction - Finalized.pdf" (Who We Are). Order matches the site's
 * existing founder-card convention (Sam, then Jake).
 */
export const founders: Founder[] = [
  {
    name: "Samuel M. Chud",
    nickname: "Sam",
    title: "Founder & Principal",
    focus: "Strategy & Marketing",
    email: "sam@reciprocalwealth.com",
    phone: "774-403-5105",
    image: "/images/founders/sam-chud-stipple-display.webp",
    bio: "Brings an outside perspective and major brand experience — from a regional quick-service restaurant to the New England Patriots. Spent a decade plus at Keurig Dr. Pepper, rising from Analyst to Manager to Director across Commercialization, Innovation, Product Management and Sales Strategy. Most recently, joined KDP's Enterprise Strategy & Transformation team, reporting directly to the Chief Strategy Officer.",
    education: [
      "Northwestern University, Kellogg — Executive MBA, Finance",
      "Emory University, Goizueta — BBA with Distinction, Marketing",
      "Noble & Greenough — Secondary Education",
    ],
  },
  {
    name: "John E. Lynch, III",
    nickname: "Jake",
    title: "Founder & Principal",
    focus: "Investments & Planning",
    email: "jake@reciprocalwealth.com",
    phone: "774-403-5105",
    image: "/images/founders/jake-lynch-stipple-display.webp",
    bio: "A decade plus in (or around) wealth management. Most recently, the Operating Partner at TRIA Capital, a niche private-equity firm backing fee-only wealth platforms — including Barron's Top 100¹ firms Modera, Pathstone and Plancorp. Previously, Partner and Chief Business Officer at Adviser Investments (~$7.5B AUM), leading strategy, analytics and M&A. Unitholder Representative in Adviser Investments' 2020 sale to Summit Partners.",
    bioFootnote:
      "¹ Barron's 2025 Top 100 RIA Firms based on assets managed by the firms, growth, technology spending, succession planning, and other metrics.",
    education: [
      "University of Virginia, Darden — MBA, Asset Management",
      "Bowdoin College — BA, Government & Legal Studies",
      "Noble & Greenough — Secondary Education",
    ],
  },
];
