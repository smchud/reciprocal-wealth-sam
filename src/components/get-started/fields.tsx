"use client";

import { createContext, useContext } from "react";
import { REQUIRED_FIELDS } from "@/data/get-started-meta";

/** Validation messages for the step on screen, keyed by field name. */
export const FieldErrorsContext = createContext<Record<string, string>>({});

/**
 * Required fields carry an asterisk; everything else says "(Optional)", so
 * no visitor has to guess. Driven by REQUIRED_FIELDS unless a label sets it.
 */
export function RequirementMark({ required }: { required: boolean }) {
  return required ? (
    <span className="text-forest ml-0.5" aria-hidden="true">
      *
    </span>
  ) : (
    <span className="ml-1 font-normal text-stone">(Optional)</span>
  );
}

/**
 * Label text with its "*" or "(Optional)" glued to the last word, so the tag
 * never drops onto a line by itself.
 */
export function LabelText({ children, required }: { children: React.ReactNode; required: boolean }) {
  if (typeof children === "string") {
    const text = children.trimEnd();
    const i = text.lastIndexOf(" ");
    return (
      <>
        {i >= 0 ? text.slice(0, i + 1) : ""}
        <span className="whitespace-nowrap">
          {i >= 0 ? text.slice(i + 1) : text}
          <RequirementMark required={required} />
        </span>
      </>
    );
  }
  return (
    <>
      {children}
      <RequirementMark required={required} />
    </>
  );
}

/** Label for a group of inputs (a name, a phone, an address). */
export function GroupLabel({ children, required = false }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className={labelClass}>
      <LabelText required={required}>{children}</LabelText>
    </label>
  );
}

export interface Option {
  value: string;
  label: string;
}

export type IntakeData = Record<string, string | string[]>;

export function getStr(data: IntakeData, name: string): string {
  const v = data[name];
  return typeof v === "string" ? v : "";
}

export function getArr(data: IntakeData, name: string): string[] {
  const v = data[name];
  return Array.isArray(v) ? v : [];
}

export const inputClass =
  "w-full min-h-11 rounded-sm border border-near-black/15 bg-card px-3 py-2.5 text-sm text-near-black placeholder:text-stone outline-none transition-colors focus:border-forest";
export const labelClass = "block text-sm font-medium text-near-black mb-1.5";
export const subLabelClass = "block text-xs font-medium text-stone mb-1.5";
export const helpClass = "text-xs text-stone mb-3 leading-relaxed";
export const errorTextClass = "mt-1.5 text-xs text-red-700";
export const choiceClass =
  "flex items-start gap-3 rounded-sm border border-near-black/15 bg-card px-3.5 py-3 min-h-11 cursor-pointer transition-colors has-[:checked]:border-deep-forest has-[:checked]:bg-forest-10";

export function FieldWrap({
  name,
  label,
  help,
  error,
  required,
  htmlFor,
  children,
}: {
  name?: string;
  label?: string;
  help?: string;
  error?: string;
  required?: boolean;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  const errors = useContext(FieldErrorsContext);
  const isRequired = required ?? (name ? REQUIRED_FIELDS.has(name) : false);
  error = error ?? (name ? errors[name] : undefined);
  return (
    <div data-field={name}>
      {label && (
        <label className={labelClass} htmlFor={htmlFor}>
          <LabelText required={isRequired}>{label}</LabelText>
        </label>
      )}
      {help && <p className={helpClass}>{help}</p>}
      {children}
      {error && (
        <p className={errorTextClass} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  name,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  help,
  required,
  error,
  autoComplete,
}: {
  name: string;
  label?: string;
  value: string;
  onChange: (name: string, value: string) => void;
  type?: string;
  placeholder?: string;
  help?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  const errors = useContext(FieldErrorsContext);
  error = error ?? errors[name];
  return (
    <FieldWrap name={name} label={label} help={help} error={error} required={required} htmlFor={`f-${name}`}>
      <input
        id={`f-${name}`}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(name, e.target.value)}
        className={`${inputClass}${error ? " border-red-400" : ""}`}
        aria-invalid={!!error}
      />
    </FieldWrap>
  );
}

export function TextAreaField({
  name,
  label,
  value,
  onChange,
  placeholder,
  help,
}: {
  name: string;
  label?: string;
  value: string;
  onChange: (name: string, value: string) => void;
  placeholder?: string;
  help?: string;
}) {
  return (
    <FieldWrap name={name} label={label} help={help} htmlFor={`f-${name}`}>
      <textarea
        id={`f-${name}`}
        name={name}
        value={value}
        placeholder={placeholder}
        rows={4}
        onChange={(e) => onChange(name, e.target.value)}
        className={`${inputClass} resize-y`}
      />
    </FieldWrap>
  );
}

export function SelectField({
  name,
  label,
  value,
  onChange,
  options,
  help,
}: {
  name: string;
  label?: string;
  value: string;
  onChange: (name: string, value: string) => void;
  options: Option[];
  help?: string;
}) {
  return (
    <FieldWrap name={name} label={label} help={help} htmlFor={`f-${name}`}>
      <select
        id={`f-${name}`}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        className={inputClass}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldWrap>
  );
}

export function RadioGroup({
  name,
  label,
  value,
  onChange,
  options,
  help,
}: {
  name: string;
  label?: string;
  value: string;
  onChange: (name: string, value: string) => void;
  options: Option[];
  help?: string;
}) {
  return (
    <FieldWrap name={name} label={label} help={help}>
      <div className="flex flex-col gap-2">
        {options.map((o) => (
          <label key={o.value} className={choiceClass}>
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(name, o.value)}
              className="mt-0.5 accent-deep-forest"
            />
            <span className="text-sm text-near-black">{o.label}</span>
          </label>
        ))}
      </div>
    </FieldWrap>
  );
}

export function CheckboxGroup({
  name,
  label,
  value,
  onChange,
  options,
  help,
  maxSelect,
}: {
  name: string;
  label?: string;
  value: string[];
  onChange: (name: string, value: string[]) => void;
  options: Option[];
  help?: string;
  maxSelect?: number;
}) {
  function toggle(optionValue: string) {
    const has = value.includes(optionValue);
    if (has) {
      onChange(name, value.filter((v) => v !== optionValue));
      return;
    }
    if (maxSelect && value.length >= maxSelect) return;
    onChange(name, [...value, optionValue]);
  }

  return (
    <FieldWrap name={name} label={label} help={help}>
      <div className="flex flex-col gap-2">
        {options.map((o) => {
          const checked = value.includes(o.value);
          const disabled = !checked && !!maxSelect && value.length >= maxSelect;
          return (
            <label
              key={o.value}
              className={`${choiceClass}${disabled ? " opacity-50 cursor-not-allowed" : ""}`}
            >
              <input
                type="checkbox"
                name={name}
                value={o.value}
                checked={checked}
                disabled={disabled}
                onChange={() => toggle(o.value)}
                className="mt-0.5 accent-deep-forest"
              />
              <span className="text-sm text-near-black">{o.label}</span>
            </label>
          );
        })}
      </div>
    </FieldWrap>
  );
}

export function ScaleField({
  name,
  label,
  value,
  onChange,
  minLabel,
  maxLabel,
  help,
  steps = 5,
}: {
  name: string;
  label?: string;
  value: string;
  onChange: (name: string, value: string) => void;
  minLabel: string;
  maxLabel: string;
  help?: string;
  steps?: number;
}) {
  const options = Array.from({ length: steps }, (_, i) => String(i + 1));
  return (
    <FieldWrap name={name} label={label} help={help}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs text-stone min-w-[9ch]">{minLabel}</span>
        <div className="flex gap-2">
          {options.map((v) => (
            <label
              key={v}
              className={`flex h-11 w-11 items-center justify-center rounded-sm border border-near-black/15 bg-card text-sm cursor-pointer transition-colors has-[:checked]:bg-deep-forest has-[:checked]:border-deep-forest has-[:checked]:text-white`}
            >
              <input
                type="radio"
                name={name}
                value={v}
                checked={value === v}
                onChange={() => onChange(name, v)}
                className="sr-only"
              />
              {v}
            </label>
          ))}
        </div>
        <span className="text-xs text-stone min-w-[9ch]">{maxLabel}</span>
      </div>
    </FieldWrap>
  );
}

export interface LikertStatement {
  name: string;
  label: string;
}

const LIKERT_COLUMNS = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];

export function LikertGrid({
  label,
  help,
  statements,
  value,
  onChange,
}: {
  label?: string;
  help?: string;
  statements: LikertStatement[];
  value: Record<string, string>;
  onChange: (name: string, val: string) => void;
}) {
  const errors = useContext(FieldErrorsContext);
  const allRequired = statements.every((st) => REQUIRED_FIELDS.has(st.name));
  const missing = statements.some((st) => errors[st.name]);
  return (
    <FieldWrap
      label={label}
      help={help}
      required={allRequired}
      error={missing ? "Please answer each statement." : undefined}
    >
      {/* No overflow-x-auto wrapper here on purpose: overflow-x:auto implicitly
          makes overflow-y auto too, which turns this div into a scroll
          container and breaks position:sticky against the page scroll.
          table-fixed + narrow explicit column widths keep this within the
          content column at any supported viewport instead. */}
      <table className="w-full table-fixed border-collapse text-sm">
        <thead>
          <tr>
            <th className="sticky top-[136px] z-10 bg-paper text-left pb-2 pr-2 font-medium text-near-black border-b border-near-black/10" />
            {LIKERT_COLUMNS.map((col) => (
              <th
                key={col}
                className="sticky top-[136px] z-10 bg-paper w-10 sm:w-16 pb-2 px-0.5 text-center text-[10px] sm:text-[11px] uppercase tracking-wide text-stone font-semibold border-b border-near-black/10"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {statements.map((st) => (
            <tr key={st.name} data-field={st.name} className="border-t border-near-black/10">
              <td className={`py-3 pr-2 align-middle ${errors[st.name] ? "text-red-700" : "text-near-black"}`}>
                {st.label}
              </td>
              {LIKERT_COLUMNS.map((_, i) => {
                const v = String(i + 1);
                return (
                  <td key={v} className="text-center align-middle">
                    <input
                      type="radio"
                      name={st.name}
                      value={v}
                      checked={value[st.name] === v}
                      onChange={() => onChange(st.name, v)}
                      className="accent-deep-forest h-4 w-4"
                      aria-label={`${st.label}: ${LIKERT_COLUMNS[i]}`}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </FieldWrap>
  );
}

export function RankOrderField({
  name,
  label,
  help,
  items,
  onChange,
}: {
  name: string;
  label?: string;
  help?: string;
  items: Option[];
  onChange: (name: string, value: string[]) => void;
}) {
  function move(index: number, dir: -1 | 1) {
    const next = [...items];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(
      name,
      next.map((o) => o.value)
    );
  }

  return (
    <FieldWrap name={name} label={label} help={help}>
      <ol className="flex flex-col gap-2">
        {items.map((item, i) => (
          <li
            key={item.value}
            className="flex items-center gap-3 rounded-sm border border-near-black/15 bg-card px-3.5 py-3 min-h-11"
          >
            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-hairline text-xs font-semibold text-near-black">
              {i + 1}
            </span>
            <span className="flex-1 text-sm text-near-black">{item.label}</span>
            <div className="flex flex-shrink-0 gap-1">
              <button
                type="button"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                aria-label={`Move ${item.label} up`}
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-near-black/15 text-near-black disabled:opacity-30 disabled:cursor-not-allowed hover:bg-card transition-colors cursor-pointer"
              >
                &#8593;
              </button>
              <button
                type="button"
                onClick={() => move(i, 1)}
                disabled={i === items.length - 1}
                aria-label={`Move ${item.label} down`}
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-near-black/15 text-near-black disabled:opacity-30 disabled:cursor-not-allowed hover:bg-card transition-colors cursor-pointer"
              >
                &#8595;
              </button>
            </div>
          </li>
        ))}
      </ol>
    </FieldWrap>
  );
}

export function Conditional({ show, children }: { show: boolean; children: React.ReactNode }) {
  if (!show) return null;
  return <div className="mt-3 pl-4 border-l-2 border-forest-25">{children}</div>;
}

export function QuestionBlock({ children }: { children: React.ReactNode }) {
  return <div className="mb-8 pb-8 border-b border-near-black/10 last:border-b-0 last:mb-0 last:pb-0">{children}</div>;
}
