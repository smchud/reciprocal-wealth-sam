/**
 * Whether a visitor actually answered a group of questions. The Quick Risk
 * Check never asks the psychographic or effort questions, and anyone can
 * skip them on the full profile, so the scores built from them are only
 * real when at least one input was answered. Checked by answers rather than
 * by path, so answers carried over from a path switch still count.
 */

type IntakeData = Record<string, unknown>;

export const PSYCHOGRAPHIC_FIELDS = [
  "psy_p1",
  "psy_p2",
  "psy_p3",
  "psy_p4",
  "psy_c1",
  "psy_c2",
  "psy_c3",
  "psy_c4",
] as const;

export const EFFORT_FIELDS = ["services_desired", "involvement", "contact_frequency", "checking_frequency"] as const;

export function hasAnswer(data: IntakeData, name: string): boolean {
  const v = data[name];
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === "string") return v.trim() !== "";
  return v !== undefined && v !== null;
}

export function anyAnswered(data: IntakeData, names: readonly string[]): boolean {
  return names.some((name) => hasAnswer(data, name));
}
