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
  education: Education[];
}

export type SealId = "northwestern" | "emory" | "nobles" | "uva" | "bowdoin";

export interface Education {
  /** Set in caps, bold (the deck's treatment). */
  school: string;
  degree: string;
  /** Stipple seal in /images/seals/<id>.png. */
  seal: SealId;
}

/**
 * Show the stipple school seals beside each degree. The seals are the
 * schools' marks (redrawn in stipple, Sept. 2026); universities restrict
 * seal use, so this stays a single switch until that's cleared.
 */
export const SHOW_SCHOOL_SEALS = true;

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
    image: "/images/founders/sam-chud-deck.png",
    bio: "Brings an outside perspective and major brand experience — from a regional quick-service restaurant to the New England Patriots. Spent a decade plus at Keurig Dr. Pepper, rising from Analyst to Manager to Director across Commercialization, Innovation, Product Management and Sales Strategy. Most recently, joined KDP's Enterprise Strategy & Transformation team, reporting directly to the Chief Strategy Officer.",
    education: [
      { school: "Northwestern University, Kellogg", degree: "Executive MBA, Finance", seal: "northwestern" },
      { school: "Emory University, Goizueta", degree: "BBA with Distinction, Marketing", seal: "emory" },
      { school: "Noble & Greenough", degree: "Secondary Education", seal: "nobles" },
    ],
  },
  {
    name: "John E. Lynch, III",
    nickname: "Jake",
    title: "Founder & Principal",
    focus: "Investments & Planning",
    email: "jake@reciprocalwealth.com",
    phone: "774-403-5105",
    image: "/images/founders/jake-lynch-deck.png",
    bio: "A decade plus in (or around) wealth management. Most recently, the Operating Partner at TRIA Capital, a niche private-equity firm backing fee-only wealth platforms — including Barron's Top 100¹ firms Modera, Pathstone and Plancorp. Previously, Partner and Chief Business Officer at Adviser Investments (~$7.5B AUM), leading strategy, analytics and M&A. Unitholder Representative in Adviser Investments' 2020 sale to Summit Partners.",
    bioFootnote:
      "¹ Barron's 2025 Top 100 RIA Firms based on assets managed by the firms, growth, technology spending, succession planning, and other metrics.",
    education: [
      { school: "University of Virginia, Darden", degree: "MBA, Asset Management", seal: "uva" },
      { school: "Bowdoin College", degree: "BA, Government & Legal Studies", seal: "bowdoin" },
      { school: "Noble & Greenough", degree: "Secondary Education", seal: "nobles" },
    ],
  },
];
