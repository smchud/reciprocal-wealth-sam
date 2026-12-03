"use client";

import {
  IntakeData,
  getStr,
  getArr,
  TextField,
  TextAreaField,
  RadioGroup,
  CheckboxGroup,
  ScaleField,
  Conditional,
  QuestionBlock,
} from "./fields";

const EXPERIENCE_OPTIONS = [
  { value: "beginner", label: "Beginner — little beyond a 401(k)" },
  { value: "some", label: "Some — I've made my own investment decisions" },
  { value: "experienced", label: "Experienced — I've run a multi-asset portfolio for years" },
  { value: "sophisticated", label: "Sophisticated — private investments, options or alternatives" },
];

const INSTRUMENTS_OPTIONS = [
  { value: "index", label: "Index funds or ETFs" },
  { value: "stocks", label: "Individual stocks" },
  { value: "bonds", label: "Bonds or bond funds" },
  { value: "mutual", label: "Actively managed mutual funds" },
  { value: "cef", label: "Closed-end funds" },
  { value: "real_estate", label: "Real estate or REITs" },
  { value: "options", label: "Options or other derivatives" },
  { value: "pe_vc_hf", label: "Private equity, venture capital or hedge funds" },
  { value: "crypto", label: "Cryptocurrency" },
  { value: "none", label: "None of these" },
];

const CHECKING_FREQUENCY_OPTIONS = [
  { value: "multi_daily", label: "Several times a day" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "annually", label: "Annually or less" },
];

const INVOLVEMENT_OPTIONS = [
  { value: "hands_off", label: "Hands-off — a trusted advisor handles it" },
  { value: "informed", label: "Informed — I want to understand decisions, not make them" },
  { value: "collaborative", label: "Collaborative — I want a say in major decisions" },
  { value: "hands_on", label: "Hands-on — I drive decisions, with advisor input" },
];

const PRIOR_ADVISOR_OPTIONS = [
  { value: "self", label: "I do" },
  { value: "another_advisor", label: "Another advisor or firm" },
  { value: "robo", label: "A robo-advisor or automated platform" },
  { value: "family", label: "A family member or friend" },
  { value: "other", label: "Other" },
];

const PRIOR_DISSATISFACTION_OPTIONS = [
  { value: "fees", label: "Fees or expenses" },
  { value: "unresponsive", label: "Poor communication or responsiveness" },
  { value: "underperformance", label: "Performance versus the market" },
  { value: "poor_planning", label: "Inadequate financial planning" },
  { value: "distrust", label: "Distrust or a poor fit" },
  { value: "na", label: "N/A — no previous advisor" },
  { value: "other", label: "Other" },
];

interface SectionProps {
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}

export default function Section5({ data, setField }: SectionProps) {
  const selfConfidence = getStr(data, "self_confidence");
  const priorAdvisor = getArr(data, "prior_advisor");

  return (
    <div>
      <QuestionBlock>
        <RadioGroup
          name="experience"
          label="How would you describe your investing experience?"
          value={getStr(data, "experience")}
          onChange={setField}
          options={EXPERIENCE_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <ScaleField
          name="self_confidence"
          label="How confident are you managing your own investments?"
          value={selfConfidence}
          onChange={setField}
          minLabel="Not Confident"
          maxLabel="Very Confident"
        />
        <Conditional show={selfConfidence === "4" || selfConfidence === "5"}>
          <TextAreaField
            name="advisor_expectations"
            label="What would you want from an advisor?"
            value={getStr(data, "advisor_expectations")}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <CheckboxGroup
          name="instruments"
          label="Which of these have you owned?"
          help="Select all that apply."
          value={getArr(data, "instruments")}
          onChange={setField}
          options={INSTRUMENTS_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="checking_frequency"
          label="How often do you check your accounts?"
          value={getStr(data, "checking_frequency")}
          onChange={setField}
          options={CHECKING_FREQUENCY_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="involvement"
          label="How involved do you want to be in investment decisions?"
          value={getStr(data, "involvement")}
          onChange={setField}
          options={INVOLVEMENT_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <CheckboxGroup
          name="prior_advisor"
          label="Who manages your investments today?"
          help="Select all that apply."
          value={priorAdvisor}
          onChange={setField}
          options={PRIOR_ADVISOR_OPTIONS}
        />
        <Conditional show={priorAdvisor.includes("another_advisor")}>
          <TextField
            name="prior_advisor_name"
            label="Name of Their Firm"
            value={getStr(data, "prior_advisor_name")}
            onChange={setField}
          />
        </Conditional>
        <Conditional show={priorAdvisor.includes("other")}>
          <TextField
            name="prior_advisor_other"
            label="Please Specify"
            value={getStr(data, "prior_advisor_other")}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <CheckboxGroup
          name="prior_dissatisfaction"
          label="What, if anything, has disappointed you about that arrangement?"
          help="Select all that apply."
          value={getArr(data, "prior_dissatisfaction")}
          onChange={setField}
          options={PRIOR_DISSATISFACTION_OPTIONS}
        />
      </QuestionBlock>
    </div>
  );
}
