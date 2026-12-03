"use client";

import {
  IntakeData,
  getStr,
  TextField,
  RadioGroup,
  Conditional,
  QuestionBlock,
  GroupLabel,
  inputClass,
} from "./fields";
import {
  INVESTABLE_ASSETS_OPTIONS,
  EMERGENCY_FUND_OPTIONS,
  SAVINGS_RATE_OPTIONS,
  INHERITANCE_MAGNITUDE_OPTIONS,
} from "@/data/get-started-options";

const ASSET_ROWS = [
  { key: "cash", label: "Checking / Savings / Money Market" },
  { key: "taxable", label: "Taxable Brokerage" },
  { key: "401k", label: "401(k) / 403(b) / 457(b)" },
  { key: "ira_trad", label: "Traditional / Rollover IRA" },
  { key: "ira_roth", label: "Roth IRA" },
  { key: "ira_other", label: "Other IRA: SIMPLE / SEP" },
  { key: "529", label: "529 Plans" },
  { key: "equity", label: "Employer Equity (RSUs, Options, ESPP)" },
  { key: "other", label: "Other: Privates, Alternatives, Crypto" },
];

const LIABILITY_ROWS = [
  { key: "liab_mortgage", label: "Mortgage" },
  { key: "liab_student", label: "Student Loans" },
  { key: "liab_auto", label: "Auto / Personal Loans" },
  { key: "liab_cc", label: "Credit Card Debt" },
];

const INHERITANCE_OPTIONS = [
  { value: "yes_10", label: "Yes — within 10 years" },
  { value: "yes_later", label: "Yes — more than 10 years out" },
  { value: "possible", label: "Possibly, but the size or timing is uncertain" },
  { value: "no", label: "No" },
  { value: "no_say", label: "Prefer not to say" },
];

interface SectionProps {
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}

export default function Section3({ data, setField }: SectionProps) {
  const emergencyFund = getStr(data, "emergency_fund");
  const inheritance = getStr(data, "inheritance");
  const assetsOtherValue = getStr(data, "assets_other_value");

  return (
    <div>
      <QuestionBlock>
        <RadioGroup
          name="investable_assets"
          label="Approximate Investable Assets"
          help="Investments, retirement accounts and cash beyond an emergency fund. Exclude home equity."
          value={getStr(data, "investable_assets")}
          onChange={setField}
          options={INVESTABLE_ASSETS_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <GroupLabel>Roughly, how are these assets distributed today?</GroupLabel>
        <p className="text-xs text-stone leading-relaxed mb-1">
          Best estimates are fine. Leave blank what doesn&rsquo;t apply.
        </p>
        <p className="text-xs text-stone leading-relaxed mb-3">
          If you&rsquo;d rather upload statements securely, you can leave blank and do that at the end.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm min-w-[520px]">
            <thead>
              <tr className="border-b border-near-black/10">
                <th className="text-left pb-2 text-[11px] uppercase tracking-wide text-stone font-semibold">
                  Account Type
                </th>
                <th className="text-left pb-2 text-[11px] uppercase tracking-wide text-stone font-semibold">
                  Approximate Value
                </th>
                <th className="text-left pb-2 text-[11px] uppercase tracking-wide text-stone font-semibold">
                  Held Where
                </th>
              </tr>
            </thead>
            <tbody>
              {ASSET_ROWS.map((row) => (
                <tr key={row.key} className="border-b border-near-black/5">
                  <td className="py-2 pr-3 text-near-black whitespace-nowrap">{row.label}</td>
                  <td className="py-2 pr-3">
                    <input
                      className={inputClass}
                      placeholder="$"
                      value={getStr(data, `assets_${row.key}_value`)}
                      onChange={(e) => setField(`assets_${row.key}_value`, e.target.value)}
                    />
                  </td>
                  <td className="py-2">
                    <input
                      className={inputClass}
                      placeholder="e.g., Fidelity, Schwab"
                      value={getStr(data, `assets_${row.key}_where`)}
                      onChange={(e) => setField(`assets_${row.key}_where`, e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Conditional show={assetsOtherValue.trim() !== ""}>
          <TextField
            name="assets_other_specify"
            label="What Are the “Other” Assets?"
            value={getStr(data, "assets_other_specify")}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <GroupLabel>Major Liabilities (Approximate Balances)</GroupLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
          {LIABILITY_ROWS.map((row) => (
            <div key={row.key}>
              <label className="block text-xs text-stone mb-1.5">{row.label}</label>
              <input
                className={inputClass}
                placeholder="$"
                value={getStr(data, row.key)}
                onChange={(e) => setField(row.key, e.target.value)}
              />
            </div>
          ))}
        </div>
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="emergency_fund"
          label="Do you have cash to cover 3–6 months of expenses?"
          value={emergencyFund}
          onChange={setField}
          options={EMERGENCY_FUND_OPTIONS}
        />
        <Conditional show={emergencyFund === "no" || emergencyFund === "unsure"}>
          <TextField
            name="cash_balance"
            label="About how much cash do you have?"
            help="Checking, savings and money market. A rough figure is fine."
            placeholder="$"
            value={getStr(data, "cash_balance")}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="savings_rate_pretax"
          label="What % of your pre-tax household income do you save for retirement annually?"
          help="A 401(k) or similar pre-tax plan."
          value={getStr(data, "savings_rate_pretax")}
          onChange={setField}
          options={SAVINGS_RATE_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="savings_rate_posttax"
          label="What % of your after-tax household income do you save annually?"
          help="Savings, brokerage, a Roth IRA or a 529."
          value={getStr(data, "savings_rate_posttax")}
          onChange={setField}
          options={SAVINGS_RATE_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="inheritance"
          label="Do you expect a meaningful inheritance or family gift?"
          value={inheritance}
          onChange={setField}
          options={INHERITANCE_OPTIONS}
        />
        <Conditional show={["yes_10", "yes_later", "possible"].includes(inheritance)}>
          <RadioGroup
            name="inheritance_magnitude"
            label="Approximate Amount"
            value={getStr(data, "inheritance_magnitude")}
            onChange={setField}
            options={INHERITANCE_MAGNITUDE_OPTIONS}
          />
        </Conditional>
      </QuestionBlock>
    </div>
  );
}
