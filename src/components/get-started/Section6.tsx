"use client";

import { IntakeData, getStr, RadioGroup, LikertGrid, QuestionBlock } from "./fields";

// Scored items (scoring.ts). Wording is tightened but every amount, threshold
// and value code is unchanged, so answers mean exactly what they did.
const Q32_OPTIONS = [
  { value: "1", label: "$950,000 (down 5%)" },
  { value: "2", label: "$900,000 (down 10%)" },
  { value: "3", label: "$800,000 (down 20%)" },
  { value: "4", label: "$700,000 (down 30%)" },
  { value: "5", label: "I wouldn't sell over short-term losses" },
];

const Q33_OPTIONS = [
  { value: "1", label: "A: averages about 5% a year; worst single year about −8%" },
  { value: "2", label: "B: averages about 6.5% a year; worst single year about −15%" },
  { value: "3", label: "C: averages about 8% a year; worst single year about −25%" },
  { value: "4", label: "D: averages about 9.5% a year; worst single year about −35%" },
];

const Q34_OPTIONS = [
  { value: "1", label: "Sell — get to safety and wait it out" },
  { value: "2", label: "Sell some — reduce exposure but stay partly invested" },
  { value: "3", label: "Nothing — stick to the plan" },
  { value: "4", label: "Buy more — it's a good time to add" },
];

const Q36_OPTIONS = [
  { value: "1", label: "Even a drop of about 5% would weigh on me" },
  { value: "2", label: "Up to about 10%" },
  { value: "3", label: "Up to about 20%" },
  { value: "4", label: "Up to about 30%" },
  { value: "5", label: "Larger drops wouldn't change my behavior" },
];

const Q38_OPTIONS = [
  { value: "1", label: "Catastrophic — selling at a loss would put me in real trouble" },
  { value: "2", label: "Painful but manageable" },
  { value: "3", label: "Inconvenient, but no threat to my plans" },
  { value: "4", label: "Not an issue — I have other resources" },
];

const Q37_STATEMENTS = [
  { name: "risk_q37_1", label: "I'd rather earn a modest, predictable return than chase a higher, more volatile one" },
  { name: "risk_q37_2", label: "If I had a sizable cash windfall today, I'd want it invested within a few months" },
  { name: "risk_q37_3", label: "I see market downturns mostly as opportunities, not threats" },
  { name: "risk_q37_4", label: "I'd be uncomfortable seeing my account 15% below its peak, even knowing it would likely recover" },
];

interface SectionProps {
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}

export default function Section6({ data, setField }: SectionProps) {
  return (
    <div>
      <QuestionBlock>
        <RadioGroup
          name="risk_q32"
          label="At what value would you seriously consider selling?"
          help="Say you invest $1,000,000 with us and it falls over the next 12 months."
          value={getStr(data, "risk_q32")}
          onChange={setField}
          options={Q32_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="risk_q33"
          label="Which hypothetical portfolio would you most want to own for the next 10 years?"
          help="Higher potential returns generally come with bigger short-term swings."
          value={getStr(data, "risk_q33")}
          onChange={setField}
          options={Q33_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="risk_q34"
          label="The market just fell 20% in three months, and the news is bleak. What do you do?"
          value={getStr(data, "risk_q34")}
          onChange={setField}
          options={Q34_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="risk_q36"
          label="How large a drop could you tolerate before it affected your sleep, work or relationships?"
          value={getStr(data, "risk_q36")}
          onChange={setField}
          options={Q36_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <LikertGrid
          label="How much do you agree with each statement?"
          statements={Q37_STATEMENTS}
          value={{
            risk_q37_1: getStr(data, "risk_q37_1"),
            risk_q37_2: getStr(data, "risk_q37_2"),
            risk_q37_3: getStr(data, "risk_q37_3"),
            risk_q37_4: getStr(data, "risk_q37_4"),
          }}
          onChange={setField}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="risk_q38"
          label="If you had to withdraw money during a downturn, how big a problem would that be?"
          value={getStr(data, "risk_q38")}
          onChange={setField}
          options={Q38_OPTIONS}
        />
      </QuestionBlock>
    </div>
  );
}
