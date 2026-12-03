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
  Conditional,
  QuestionBlock,
} from "./fields";
import { TIME_HORIZON_OPTIONS, CHARITABLE_GIVING_OPTIONS } from "@/data/get-started-options";
import { PRIORITIES_LABELS } from "@/data/get-started-meta";

const PRIORITIES_OPTIONS: Option[] = Object.entries(PRIORITIES_LABELS).map(([value, label]) => ({ value, label }));

interface SectionProps {
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}

export default function Section4({ data, setField }: SectionProps) {
  const priorities = getArr(data, "priorities");
  const rankedPriorities: Option[] = priorities
    .map((v) => PRIORITIES_OPTIONS.find((o) => o.value === v))
    .filter((o): o is Option => Boolean(o));

  return (
    <div>
      <QuestionBlock>
        <CheckboxGroup
          name="priorities"
          label="Which of these are priorities for you?"
          help="Select all that apply."
          value={priorities}
          onChange={setField}
          options={PRIORITIES_OPTIONS}
        />
        <Conditional show={priorities.includes("other")}>
          <TextField
            name="priorities_other"
            label="Please Specify"
            value={getStr(data, "priorities_other")}
            onChange={setField}
          />
        </Conditional>
        <Conditional show={rankedPriorities.length > 1}>
          <RankOrderField
            name="priorities"
            label="Rank them in order of importance"
            help="Use the arrows. Put what matters most at #1."
            items={rankedPriorities}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="time_horizon"
          label="When will you start drawing on most of these investments?"
          value={getStr(data, "time_horizon")}
          onChange={setField}
          options={TIME_HORIZON_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <TextAreaField
          name="major_expenditures"
          label="Any major expenses planned in the next 3–5 years?"
          help="A home, tuition, a wedding, a business investment, a sabbatical."
          value={getStr(data, "major_expenditures")}
          onChange={setField}
        />
      </QuestionBlock>

      <QuestionBlock>
        <TextAreaField
          name="nonprofit_involvement"
          label="Is anyone in your immediate family involved with non-profits?"
          help="Board, advisory or volunteer roles. Names are welcome."
          value={getStr(data, "nonprofit_involvement")}
          onChange={setField}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="charitable_giving"
          label="Annual Charitable Giving"
          value={getStr(data, "charitable_giving")}
          onChange={setField}
          options={CHARITABLE_GIVING_OPTIONS}
        />
      </QuestionBlock>
    </div>
  );
}
