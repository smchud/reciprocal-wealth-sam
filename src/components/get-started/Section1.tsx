"use client";

import { useRef, useState } from "react";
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
  inputClass,
} from "./fields";
import { MARITAL_OPTIONS } from "@/data/get-started-options";

const COUNTRY_OPTIONS = [
  { value: "USA", label: "U.S.A." },
  { value: "Canada", label: "Canada" },
  { value: "United Kingdom", label: "United Kingdom" },
  { value: "Australia", label: "Australia" },
  { value: "Other", label: "Other" },
];

// Only "yes" reveals the child name/DOB fields below - "yes_private" is for
// clients who have children but would rather not list them. Existing value
// codes are kept so answers already stored against them still resolve.
const HAS_CHILDREN_OPTIONS = [
  { value: "none", label: "None, and none planned" },
  { value: "planning", label: "None yet, but planned in the next few years" },
  { value: "yes_private", label: "Yes — I'd rather not share details" },
  { value: "yes", label: "Yes — I'll share details" },
];

const HOBBIES_OPTIONS = [
  { value: "golf", label: "Golf" },
  { value: "travel", label: "Travel" },
  { value: "dining", label: "Dining out" },
  { value: "exercise", label: "Exercise" },
  { value: "live_entertainment", label: "Live entertainment (music, sports, theater)" },
  { value: "other", label: "Other" },
];

const PHONE_TYPE_OPTIONS = [
  { value: "cell", label: "Cell" },
  { value: "home", label: "Home" },
  { value: "work", label: "Work" },
];

function detectChildIds(data: IntakeData): number[] {
  const ids = new Set<number>();
  Object.keys(data).forEach((key) => {
    const match = key.match(/^child_(\d+)_name$/);
    if (match) ids.add(parseInt(match[1], 10));
  });
  return Array.from(ids).sort((a, b) => a - b);
}

interface SectionProps {
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}

export default function Section1({ data, setField }: SectionProps) {
  const [childIds, setChildIds] = useState<number[]>(() => detectChildIds(data));
  const nextChildId = useRef(Math.max(0, ...childIds) + 1);

  function addChild() {
    setChildIds((prev) => [...prev, nextChildId.current++]);
  }
  function removeChild(id: number) {
    setChildIds((prev) => prev.filter((i) => i !== id));
    setField(`child_${id}_name`, "");
    setField(`child_${id}_dob`, "");
    setField(`child_${id}_school`, "");
  }

  const maritalStatus = getStr(data, "marital_status");
  const hasChildren = getStr(data, "has_children");
  const hobbies = getArr(data, "hobbies");

  return (
    <div>
      <QuestionBlock>
        <GroupLabel required>Your Name</GroupLabel>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <TextField
            name="first_name"
            value={getStr(data, "first_name")}
            onChange={setField}
            placeholder="First"
            autoComplete="given-name"
          />
          <TextField
            name="middle_name"
            value={getStr(data, "middle_name")}
            onChange={setField}
            placeholder="Middle (Optional)"
            autoComplete="additional-name"
          />
          <TextField
            name="last_name"
            value={getStr(data, "last_name")}
            onChange={setField}
            placeholder="Last"
            autoComplete="family-name"
          />
        </div>
        <div className="mt-4 max-w-[20rem]">
          <TextField
            name="preferred_name"
            label="Preferred Name"
            value={getStr(data, "preferred_name")}
            onChange={setField}
            placeholder="What we should call you"
          />
        </div>
      </QuestionBlock>

      <QuestionBlock>
        <TextField
          name="dob"
          label="Date of Birth"
          type="date"
          value={getStr(data, "dob")}
          onChange={setField}
          autoComplete="bday"
        />
      </QuestionBlock>

      <QuestionBlock>
        <TextField
          name="email"
          label="E-Mail"
          type="email"
          value={getStr(data, "email")}
          onChange={setField}
          autoComplete="email"
        />
      </QuestionBlock>

      <QuestionBlock>
        <GroupLabel>Phone</GroupLabel>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-3">
          <SelectField
            name="phone_type"
            value={getStr(data, "phone_type") || "cell"}
            onChange={setField}
            options={PHONE_TYPE_OPTIONS}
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
        <GroupLabel>Home Address</GroupLabel>
        <div className="space-y-3">
          <input
            className={inputClass}
            name="address_street"
            placeholder="Street"
            value={getStr(data, "address_street")}
            onChange={(e) => setField("address_street", e.target.value)}
            autoComplete="address-line1"
          />
          <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr] gap-3">
            <input
              className={inputClass}
              name="address_city"
              placeholder="City"
              value={getStr(data, "address_city")}
              onChange={(e) => setField("address_city", e.target.value)}
              autoComplete="address-level2"
            />
            <input
              className={inputClass}
              name="address_state"
              placeholder="State"
              value={getStr(data, "address_state")}
              onChange={(e) => setField("address_state", e.target.value)}
              autoComplete="address-level1"
            />
            <input
              className={inputClass}
              name="address_zip"
              placeholder="ZIP"
              value={getStr(data, "address_zip")}
              onChange={(e) => setField("address_zip", e.target.value)}
              autoComplete="postal-code"
            />
          </div>
          <div className="max-w-[20rem]">
            <label className={subLabelClass}>Country</label>
            <SelectField
              name="address_country"
              value={getStr(data, "address_country") || "USA"}
              onChange={setField}
              options={COUNTRY_OPTIONS}
            />
          </div>
        </div>
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="marital_status"
          label="Marital Status"
          value={maritalStatus}
          onChange={setField}
          options={MARITAL_OPTIONS}
        />
        <Conditional show={maritalStatus === "married"}>
          <GroupLabel>Your Spouse or Partner</GroupLabel>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={subLabelClass}>First Name</label>
              <TextField name="partner_first_name" value={getStr(data, "partner_first_name")} onChange={setField} />
            </div>
            <div>
              <label className={subLabelClass}>Middle Name</label>
              <TextField name="partner_middle_name" value={getStr(data, "partner_middle_name")} onChange={setField} />
            </div>
            <div>
              <label className={subLabelClass}>Last Name</label>
              <TextField name="partner_last_name" value={getStr(data, "partner_last_name")} onChange={setField} />
            </div>
          </div>
          <div className="mt-3 max-w-[20rem]">
            <label className={subLabelClass}>Preferred Name</label>
            <TextField
              name="partner_preferred_name"
              value={getStr(data, "partner_preferred_name")}
              onChange={setField}
              placeholder="What we should call them"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <div>
              <label className={subLabelClass}>Date of Birth</label>
              <TextField name="partner_dob" type="date" value={getStr(data, "partner_dob")} onChange={setField} />
            </div>
            <div>
              <label className={subLabelClass}>E-Mail</label>
              <TextField name="partner_email" type="email" value={getStr(data, "partner_email")} onChange={setField} />
            </div>
          </div>
          <div className="mt-3 max-w-[20rem]">
            <label className={subLabelClass}>Phone</label>
            <TextField name="partner_phone" type="tel" value={getStr(data, "partner_phone")} onChange={setField} />
          </div>
          <div className="mt-5">
            <RadioGroup
              name="partner_coclient"
              label="Will they be a co-client?"
              value={getStr(data, "partner_coclient")}
              onChange={setField}
              options={[
                { value: "yes", label: "Yes — we'll be joint clients" },
                { value: "no", label: "No — I'll be the sole client" },
              ]}
            />
          </div>
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <RadioGroup
          name="has_children"
          label="Children or Other Dependents"
          value={hasChildren}
          onChange={setField}
          options={HAS_CHILDREN_OPTIONS}
        />
        <Conditional show={hasChildren === "yes"}>
          <div className="space-y-3">
            {childIds.map((id) => (
              <div key={id} className="rounded-sm border border-dashed border-near-black/20 p-4 bg-warm-gray/40">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={subLabelClass}>Name</label>
                    <TextField
                      name={`child_${id}_name`}
                      value={getStr(data, `child_${id}_name`)}
                      onChange={setField}
                    />
                  </div>
                  <div>
                    <label className={subLabelClass}>Date of Birth</label>
                    <TextField
                      name={`child_${id}_dob`}
                      type="date"
                      value={getStr(data, `child_${id}_dob`)}
                      onChange={setField}
                    />
                  </div>
                </div>
                <div className="mt-3">
                  <label className={subLabelClass}>School (or N/A)</label>
                  <TextField
                    name={`child_${id}_school`}
                    value={getStr(data, `child_${id}_school`)}
                    onChange={setField}
                  />
                </div>
                <div className="text-right mt-3">
                  <button
                    type="button"
                    onClick={() => removeChild(id)}
                    className="text-xs text-red-700 hover:underline min-h-11 px-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addChild}
              className="min-h-11 rounded-sm border border-near-black/20 px-4 text-sm text-near-black hover:bg-warm-gray transition-colors"
            >
              + Add Child
            </button>
          </div>
        </Conditional>
      </QuestionBlock>

      <QuestionBlock>
        <CheckboxGroup
          name="hobbies"
          label="Hobbies & Passions"
          help="Select all that apply."
          value={hobbies}
          onChange={setField}
          options={HOBBIES_OPTIONS}
        />
        <Conditional show={hobbies.includes("other")}>
          <TextField
            name="hobbies_other"
            label="Please Specify"
            value={getStr(data, "hobbies_other")}
            onChange={setField}
          />
        </Conditional>
      </QuestionBlock>
    </div>
  );
}
