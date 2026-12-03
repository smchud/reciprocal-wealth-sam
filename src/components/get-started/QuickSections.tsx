"use client";

import { IntakeData, getStr, TextField, SelectField, RadioGroup, QuestionBlock, labelClass, helpClass } from "./fields";
import {
  MARITAL_OPTIONS,
  INCOME_RANGE_OPTIONS,
  INCOME_STABILITY_OPTIONS,
  INVESTABLE_ASSETS_OPTIONS,
  EMERGENCY_FUND_OPTIONS,
  SAVINGS_RATE_OPTIONS,
  TIME_HORIZON_OPTIONS,
} from "./options";

interface SectionProps {
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}

/**
 * Quick Risk Check, step 1: the basics. Same field names as Section 1 of the
 * full profile, so a visitor who switches paths keeps what they typed.
 */
export function QuickBasics({ data, setField, errors }: SectionProps) {
  return (
    <div>
      <QuestionBlock>
        <label className={labelClass}>
          Your name<span className="text-forest ml-0.5">*</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <TextField
            name="first_name"
            value={getStr(data, "first_name")}
            onChange={setField}
            placeholder="First"
            autoComplete="given-name"
            error={errors.first_name}
          />
          <TextField
            name="middle_name"
            value={getStr(data, "middle_name")}
            onChange={setField}
            placeholder="Middle"
            autoComplete="additional-name"
            error={errors.middle_name}
          />
          <TextField
            name="last_name"
            value={getStr(data, "last_name")}
            onChange={setField}
            placeholder="Last"
            autoComplete="family-name"
            error={errors.last_name}
          />
        </div>
        <p className={helpClass + " mt-2"}>Middle name is optional.</p>
      </QuestionBlock>

      <QuestionBlock>
        <TextField
          name="dob"
          label="Date of birth"
          type="date"
          value={getStr(data, "dob")}
          onChange={setField}
          autoComplete="bday"
        />
      </QuestionBlock>

      <QuestionBlock>
        <TextField
          name="email"
          label="Email"
          type="email"
          value={getStr(data, "email")}
          onChange={setField}
          autoComplete="email"
          error={errors.email}
        />
      </QuestionBlock>

      <QuestionBlock>
        <label className={labelClass}>Phone</label>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-3">
          <SelectField
            name="phone_type"
            value={getStr(data, "phone_type") || "cell"}
            onChange={setField}
            options={[
              { value: "cell", label: "Cell" },
              { value: "home", label: "Home" },
              { value: "work", label: "Work" },
            ]}
          />
          <TextField
            name="phone"
            value={getStr(data, "phone")}
            onChange={setField}
            type="tel"
            placeholder="(000) 000-0000"
            autoComplete="tel"
          />
        </div>
      </QuestionBlock>

      <QuestionBlock>
        <div className="max-w-[20rem]">
          <TextField
            name="address_state"
            label="State of residence"
            value={getStr(data, "address_state")}
            onChange={setField}
            autoComplete="address-level1"
          />
        </div>
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="marital_status"
          label="Marital / partnership status"
          value={getStr(data, "marital_status")}
          onChange={setField}
          options={MARITAL_OPTIONS}
        />
      </QuestionBlock>
    </div>
  );
}

/**
 * Quick Risk Check, step 2: the seven situation inputs the score uses, with
 * the same wording and answer codes as Sections 2 to 4 of the full profile.
 */
export function QuickFinances({ data, setField }: SectionProps) {
  return (
    <div>
      <QuestionBlock>
        <RadioGroup
          name="time_horizon"
          label="When will you need to start drawing on the bulk of these investments?"
          value={getStr(data, "time_horizon")}
          onChange={setField}
          options={TIME_HORIZON_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="investable_assets"
          label="Approximate investable assets"
          help="Investments, retirement accounts, cash above an emergency fund — exclude home equity."
          value={getStr(data, "investable_assets")}
          onChange={setField}
          options={INVESTABLE_ASSETS_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="income_range"
          label="Approximate household annual income (pre-tax)"
          value={getStr(data, "income_range")}
          onChange={setField}
          options={INCOME_RANGE_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="income_stability"
          label="How stable do you expect your income to be over the next 5 years?"
          value={getStr(data, "income_stability")}
          onChange={setField}
          options={INCOME_STABILITY_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="emergency_fund"
          label="Do you have cash on hand to cover 3–6 months of expenses?"
          value={getStr(data, "emergency_fund")}
          onChange={setField}
          options={EMERGENCY_FUND_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="savings_rate_pretax"
          label="What % of your pre-tax household income do you save for retirement annually?"
          help="e.g., 401-K or comparable pre-tax retirement plan"
          value={getStr(data, "savings_rate_pretax")}
          onChange={setField}
          options={SAVINGS_RATE_OPTIONS}
        />
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="savings_rate_posttax"
          label="What % of your after-tax household income do you save annually?"
          help="e.g., savings, brokerage, Roth IRA, or 529"
          value={getStr(data, "savings_rate_posttax")}
          onChange={setField}
          options={SAVINGS_RATE_OPTIONS}
        />
      </QuestionBlock>
    </div>
  );
}
