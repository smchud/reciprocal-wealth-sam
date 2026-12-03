"use client";

import {
  IntakeData,
  getStr,
  getArr,
  Option,
  TextField,
  TextAreaField,
  RadioGroup,
  CheckboxGroup,
  RankOrderField,
  LikertGrid,
  QuestionBlock,
  Conditional,
} from "./fields";

const SERVICES_DESIRED_OPTIONS = [
  { value: "investment_management", label: "Investment management" },
  { value: "financial_retirement_planning", label: "Financial or retirement planning" },
  { value: "tax_estate_planning", label: "Tax or estate planning" },
  { value: "equity_comp", label: "Equity compensation planning" },
  { value: "exit_planning", label: "Exit planning for my business" },
  { value: "philanthropy", label: "Charitable giving" },
  { value: "other", label: "Other" },
];

// Scored for the advisor-only archetype (scoring.ts); value codes unchanged.
const PSY_STATEMENTS = [
  { name: "psy_p1", label: "I'd judge my advisor mainly by whether my portfolio meets reasonable performance targets, net of fees." },
  { name: "psy_p2", label: "A thoughtful plan gives me more peace of mind than knowing last quarter's return." },
  { name: "psy_p3", label: "Lagging a relevant benchmark for a long stretch would worry me, even with my plan on track." },
  { name: "psy_p4", label: "Modest returns with my plan firmly on track would count as a win." },
  { name: "psy_c1", label: "I'd prefer my advisor reach out only when there's something genuinely important." },
  { name: "psy_c2", label: "Regular check-ins, even when little has changed, help me feel confident." },
  { name: "psy_c3", label: "Frequent contact without real news would annoy me." },
  { name: "psy_c4", label: "Seeing how my advisor thinks, regularly, is part of what I'm paying for." },
];

const CONTACT_FREQUENCY_OPTIONS = [
  { value: "as_needed", label: "Only when I need help or want to check in" },
  { value: "annual", label: "Once a year, plus when something important comes up" },
  { value: "semi", label: "Twice a year" },
  { value: "quarterly", label: "Quarterly" },
  { value: "frequent", label: "Monthly or more" },
];

const CONTACT_CHANNEL_OPTIONS = [
  { value: "email", label: "E-mail" },
  { value: "phone", label: "Phone" },
  { value: "video", label: "Video call" },
  { value: "in_person", label: "In person" },
];

const ADVISOR_QUALITIES_OPTIONS = [
  { value: "trust", label: "Trust and integrity" },
  { value: "expertise", label: "Deep technical expertise" },
  { value: "clarity", label: "Clear, jargon-free communication" },
  { value: "proactive", label: "Proactive — you reach out to me first" },
  { value: "responsive", label: "Responsive — you get back to me quickly" },
  { value: "tech", label: "Modern technology and easy digital access" },
  { value: "aligned", label: "Aligned — you invest your own money the same way" },
  { value: "education", label: "Education — helping me understand the why" },
  { value: "holistic", label: "Holistic — my whole financial picture, not just investments" },
];

const INVESTING_VALUES_OPTIONS = [
  { value: "tax", label: "Tax efficiency" },
  { value: "esg", label: "ESG or values-aligned investing" },
  { value: "exclusions", label: "Avoiding specific industries or companies" },
  { value: "income", label: "Steady income" },
  { value: "none", label: "None — the best risk-adjusted return" },
];

const REFERRAL_SOURCE_OPTIONS = [
  { value: "personal", label: "A friend, family member or colleague" },
  { value: "professional", label: "Another professional (CPA, attorney, etc.)" },
  { value: "search", label: "Online search" },
  { value: "social", label: "Social media or an article" },
  { value: "other", label: "Other" },
];

interface SectionProps {
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}

export default function Section7({ data, setField }: SectionProps) {
  const servicesDesired = getArr(data, "services_desired");
  const advisorQualities = getArr(data, "advisor_qualities");
  const rankedAdvisorQualities: Option[] = advisorQualities
    .map((v) => ADVISOR_QUALITIES_OPTIONS.find((o) => o.value === v))
    .filter((o): o is Option => Boolean(o));
  const referralSource = getStr(data, "referral_source");

  return (
    <div>
      <QuestionBlock>
        <CheckboxGroup
          name="services_desired"
          label="Which services do you want from us?"
          help="Select all that apply."
          value={servicesDesired}
          onChange={setField}
          options={SERVICES_DESIRED_OPTIONS}
        />
        <Conditional show={servicesDesired.includes("other")}>
          <TextField
            name="services_desired_other"
            label="Please Specify"
            value={getStr(data, "services_desired_other")}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <LikertGrid
          label="Working With an Advisor"
          help="No right answers. We're calibrating to you, not testing you."
          statements={PSY_STATEMENTS}
          value={Object.fromEntries(PSY_STATEMENTS.map((s) => [s.name, getStr(data, s.name)]))}
          onChange={setField}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="contact_frequency"
          label="In normal times, how often would you like to hear from us?"
          value={getStr(data, "contact_frequency")}
          onChange={setField}
          options={CONTACT_FREQUENCY_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <CheckboxGroup
          name="contact_channel"
          label="Preferred Ways to Communicate"
          help="Select all that apply."
          value={getArr(data, "contact_channel")}
          onChange={setField}
          options={CONTACT_CHANNEL_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <CheckboxGroup
          name="advisor_qualities"
          label="What matters most to you in an advisor?"
          help="Select up to 3."
          value={advisorQualities}
          onChange={setField}
          options={ADVISOR_QUALITIES_OPTIONS}
          maxSelect={3}
        />
        <Conditional show={rankedAdvisorQualities.length === 3}>
          <RankOrderField
            name="advisor_qualities"
            label="Rank your top 3"
            items={rankedAdvisorQualities}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <CheckboxGroup
          name="investing_values"
          label="Do any of these matter in how your money is invested?"
          help="Select all that apply."
          value={getArr(data, "investing_values")}
          onChange={setField}
          options={INVESTING_VALUES_OPTIONS}
        />
        <div className="mt-3">
          <TextAreaField
            name="values_notes"
            value={getStr(data, "values_notes")}
            onChange={setField}
            placeholder="Notes (Optional)"
          />
        </div>
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="referral_source"
          label="How did you hear about Reciprocal Wealth?"
          value={referralSource}
          onChange={setField}
          options={REFERRAL_SOURCE_OPTIONS}
        />
        <Conditional show={referralSource === "personal"}>
          <TextField
            name="referral_name"
            value={getStr(data, "referral_name")}
            onChange={setField}
            placeholder="Who referred you? (Optional)"
          />
        </Conditional>
        <Conditional show={referralSource === "professional"}>
          <TextField
            name="referral_name"
            value={getStr(data, "referral_name")}
            onChange={setField}
            placeholder="Which professional or firm? (Optional)"
          />
        </Conditional>
        <Conditional show={referralSource === "other"}>
          <TextField
            name="referral_other"
            label="Please Specify"
            value={getStr(data, "referral_other")}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <TextAreaField
          name="other_notes"
          label="Anything else you'd like us to know?"
          value={getStr(data, "other_notes")}
          onChange={setField}
        />
      </QuestionBlock>
    </div>
  );
}
