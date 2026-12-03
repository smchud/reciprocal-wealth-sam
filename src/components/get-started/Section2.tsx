"use client";

import {
  IntakeData,
  getStr,
  getArr,
  TextField,
  SelectField,
  RadioGroup,
  CheckboxGroup,
  Conditional,
  QuestionBlock,
  GroupLabel,
  subLabelClass,
} from "./fields";
import {
  INCOME_RANGE_OPTIONS,
  INCOME_STABILITY_OPTIONS,
  RETIRE_HORIZON_OPTIONS,
  EQUITY_PCT_OPTIONS,
} from "@/data/get-started-options";

const INDUSTRY_OPTIONS = [
  { value: "", label: "Select…" },
  { value: "medicine", label: "Medicine / Healthcare" },
  { value: "law", label: "Law" },
  { value: "technology", label: "Technology" },
  { value: "biotech", label: "Biotech / Pharma" },
  { value: "cpg", label: "Consumer Packaged Goods" },
  { value: "finance", label: "Finance / Banking" },
  { value: "consulting", label: "Consulting / Professional Services" },
  { value: "real_estate", label: "Real Estate" },
  { value: "education", label: "Education" },
  { value: "government", label: "Government / Public Sector" },
  { value: "retail", label: "Retail" },
  { value: "entertainment", label: "Entertainment" },
  { value: "na_retired", label: "N/A — Retired" },
  { value: "na_homemaker", label: "N/A — Homemaker" },
  { value: "other", label: "Other" },
];

const EDUCATION_OPTIONS = [
  { value: "hs", label: "High school" },
  { value: "associate", label: "Associate degree" },
  { value: "bachelor", label: "Bachelor's degree" },
  { value: "master", label: "Master's degree" },
  { value: "professional", label: "Professional degree (JD, MD, etc.)" },
  { value: "doctorate", label: "Doctorate" },
  { value: "na", label: "N/A" },
];

// Select-all list, so each source is distinct: salary, bonus and equity are
// separate items rather than "salary" and "salary plus bonus".
const INCOME_SOURCES_OPTIONS = [
  { value: "salary", label: "Salary (W-2)" },
  { value: "salary_bonus", label: "Annual bonus" },
  { value: "equity", label: "Equity compensation (RSUs, options, ESPP)" },
  { value: "self_employed", label: "Self-employment (1099)" },
  { value: "business_owner", label: "Business ownership — distributions or K-1" },
  { value: "carry", label: "Carried interest or deferred compensation" },
  { value: "retired", label: "Retirement income — portfolio, pension or Social Security" },
  { value: "other", label: "Other" },
];

interface SectionProps {
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}

export default function Section2({ data, setField }: SectionProps) {
  const maritalStatus = getStr(data, "marital_status");
  const incomeSources = getArr(data, "income_sources");

  return (
    <div>
      <QuestionBlock>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            name="occupation"
            label="Occupation"
            value={getStr(data, "occupation")}
            onChange={setField}
            placeholder="N/A if retired"
          />
          <TextField
            name="employer"
            label="Employer"
            value={getStr(data, "employer")}
            onChange={setField}
            placeholder="N/A if retired"
          />
        </div>
      </QuestionBlock>

      <QuestionBlock>
        <SelectField
          name="industry"
          label="Industry"
          value={getStr(data, "industry")}
          onChange={setField}
          options={INDUSTRY_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="education"
          label="Highest Level of Education"
          value={getStr(data, "education")}
          onChange={setField}
          options={EDUCATION_OPTIONS}
        />
      </QuestionBlock>

      {maritalStatus === "married" && (
        <QuestionBlock>
          <GroupLabel>Your Spouse or Partner</GroupLabel>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={subLabelClass}>Occupation</label>
                <TextField
                  name="partner_occupation"
                  value={getStr(data, "partner_occupation")}
                  onChange={setField}
                  placeholder="N/A if retired"
                />
              </div>
              <div>
                <label className={subLabelClass}>Employer</label>
                <TextField
                  name="partner_employer"
                  value={getStr(data, "partner_employer")}
                  onChange={setField}
                  placeholder="N/A if retired"
                />
              </div>
            </div>
            <div>
              <label className={subLabelClass}>Industry</label>
              <SelectField
                name="partner_industry"
                value={getStr(data, "partner_industry")}
                onChange={setField}
                options={INDUSTRY_OPTIONS}
              />
            </div>
            <div>
              <label className={subLabelClass}>Highest Level of Education</label>
              <RadioGroup
                name="partner_education"
                value={getStr(data, "partner_education")}
                onChange={setField}
                options={EDUCATION_OPTIONS}
              />
            </div>
          </div>
        </QuestionBlock>
      )}

      <QuestionBlock>
        <CheckboxGroup
          name="income_sources"
          label="Household Income Sources"
          help="Select all that apply."
          value={incomeSources}
          onChange={setField}
          options={INCOME_SOURCES_OPTIONS}
        />
        <Conditional show={incomeSources.includes("other")}>
          <TextField
            name="income_sources_other"
            label="Please Specify"
            value={getStr(data, "income_sources_other")}
            onChange={setField}
          />
        </Conditional>
        <Conditional show={incomeSources.includes("equity")}>
          <RadioGroup
            name="equity_pct"
            label="About what share of your pay comes as equity?"
            value={getStr(data, "equity_pct")}
            onChange={setField}
            options={EQUITY_PCT_OPTIONS}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="income_range"
          label="Annual Household Income (Pre-Tax)"
          value={getStr(data, "income_range")}
          onChange={setField}
          options={INCOME_RANGE_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="income_stability"
          label="How stable will your income be over the next 5 years?"
          value={getStr(data, "income_stability")}
          onChange={setField}
          options={INCOME_STABILITY_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="retire_horizon"
          label="When do you expect to stop working full-time?"
          value={getStr(data, "retire_horizon")}
          onChange={setField}
          options={RETIRE_HORIZON_OPTIONS}
        />
      </QuestionBlock>
    </div>
  );
}
