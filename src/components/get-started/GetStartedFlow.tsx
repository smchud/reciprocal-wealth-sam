"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  INTAKE_PATHS,
  QUICK_WHY,
  REQUIRED_BY_STEP,
  SECTION_META,
  type IntakePath,
  type StepId,
} from "@/data/get-started-meta";
import ConsentStep from "./ConsentStep";
import WelcomeStep from "./WelcomeStep";
import CompletionStep from "./CompletionStep";
import Section1 from "./Section1";
import Section2 from "./Section2";
import Section3 from "./Section3";
import Section4 from "./Section4";
import Section5 from "./Section5";
import Section6 from "./Section6";
import Section7 from "./Section7";
import { QuickBasics, QuickFinances } from "./QuickSections";
import ProgressTracker from "./ProgressTracker";
import { FieldErrorsContext, IntakeData, getStr } from "./fields";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function hasValue(data: IntakeData, name: string): boolean {
  const v = data[name];
  return Array.isArray(v) ? v.length > 0 : typeof v === "string" && v.trim() !== "";
}

/** Messages for anything required on this step that is missing or malformed. */
function stepErrors(step: StepId, data: IntakeData): Record<string, string> {
  const errs: Record<string, string> = {};
  for (const name of REQUIRED_BY_STEP[step] ?? []) {
    if (!hasValue(data, name)) errs[name] = "Required";
  }
  const email = getStr(data, "email").trim();
  if ((REQUIRED_BY_STEP[step] ?? []).includes("email") && email && !EMAIL_PATTERN.test(email)) {
    errs.email = "Please enter a valid e-mail address.";
  }
  const dob = getStr(data, "dob");
  if ((REQUIRED_BY_STEP[step] ?? []).includes("dob") && dob && new Date(dob).getTime() > Date.now()) {
    errs.dob = "Please enter a valid date of birth.";
  }
  return errs;
}

function scrollToField(name: string) {
  // After the render that shows the messages (and any step change's scroll to top).
  setTimeout(() => {
    document.querySelector(`[data-field="${name}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 120);
}

const SECTION_COMPONENTS: Record<string, React.ComponentType<{
  data: IntakeData;
  setField: (name: string, value: string | string[]) => void;
  errors: Record<string, string>;
}>> = {
  "1": Section1,
  "2": Section2,
  "3": Section3,
  "4": Section4,
  "5": Section5,
  "6": Section6,
  "7": Section7,
  q1: QuickBasics,
  q2: QuickFinances,
  // The quick path asks the full profile's risk section verbatim.
  q3: Section6,
};

/** Drafts saved before the quick path existed have no intake_path: full. */
function pathOf(data: IntakeData): IntakePath {
  return getStr(data, "intake_path") === "quick" ? "quick" : "full";
}

function stepsFor(data: IntakeData): StepId[] {
  return ["welcome", ...INTAKE_PATHS[pathOf(data)].steps.map((s) => s.id)];
}
const AUTOSAVE_DEBOUNCE_MS = 600;

type SaveStatus = "idle" | "saving" | "saved" | "error";

export default function GetStartedFlow() {
  const searchParams = useSearchParams();

  const [phase, setPhase] = useState<"loading" | "consent" | "flow" | "complete">("loading");
  const [stepIndex, setStepIndex] = useState(0);
  const [data, setData] = useState<IntakeData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [consentSubmitting, setConsentSubmitting] = useState(false);
  const [consentError, setConsentError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>();
  const [banner, setBanner] = useState<string>();
  const [showSaveModal, setShowSaveModal] = useState(false);

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const path = pathOf(data);
  const contentSteps = stepsFor(data);
  const currentStep = contentSteps[stepIndex];
  const lastStep = contentSteps[contentSteps.length - 1];

  // Load existing draft (session cookie) on mount.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/get-started/session");
        const body = await res.json();
        if (cancelled) return;

        const resumeError = searchParams.get("resume_error") === "1";

        if (body.ok && body.draft) {
          setData(body.draft.data || {});
          if (body.draft.submittedAt) {
            setPhase("complete");
            return;
          }
          const idx = stepsFor(body.draft.data || {}).indexOf(body.draft.currentStep as StepId);
          setStepIndex(idx >= 0 ? idx : 0);
          setPhase("flow");
          if (searchParams.get("resumed") === "1") {
            setBanner("Welcome back — we've restored your progress.");
          } else if (resumeError) {
            // The token itself was already used or has expired, but this
            // browser still holds a valid session from redeeming it
            // earlier - say so plainly rather than silently doing nothing.
            setBanner("That link has already been used. You're still viewing your saved progress from earlier.");
          }
        } else {
          setPhase("consent");
          if (resumeError) {
            setBanner("That link is invalid or has expired. Please start again below.");
          }
        }
      } catch {
        if (!cancelled) setPhase("consent");
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Send the respondent back to the top of the page on every step change,
  // so a long section (e.g. the asset table) doesn't leave them scrolled
  // mid-page when the next section loads.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [stepIndex, phase]);

  const saveNow = useCallback(async (step: StepId, payload: IntakeData) => {
    setSaveStatus("saving");
    try {
      const email = typeof payload.email === "string" ? payload.email : undefined;
      const res = await fetch("/api/get-started/session", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step, data: payload, email }),
      });
      const body = await res.json();
      setSaveStatus(body.ok ? "saved" : "error");
    } catch {
      setSaveStatus("error");
    }
  }, []);

  function setField(name: string, value: string | string[]) {
    setData((prev) => {
      const next = { ...prev, [name]: value };
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        saveNow(currentStep, next);
      }, AUTOSAVE_DEBOUNCE_MS);
      return next;
    });
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  async function handleConsent() {
    setConsentSubmitting(true);
    setConsentError(undefined);
    try {
      const res = await fetch("/api/get-started/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consent: true }),
      });
      const body = await res.json();
      if (!body.ok) {
        setConsentError(body.error || "Something went wrong. Please try again.");
        return;
      }
      setData(body.draft?.data || {});
      setPhase("flow");
      setStepIndex(0);
    } catch {
      setConsentError("Something went wrong. Please try again.");
    } finally {
      setConsentSubmitting(false);
    }
  }

  // Blocks moving on until this step's required questions are answered. On
  // submit it also rechecks every earlier step (a draft resumed from before
  // a question became required) and returns the visitor to the first gap.
  function validate(): boolean {
    const steps = currentStep === lastStep ? contentSteps.slice(1, stepIndex + 1) : [currentStep];
    for (const step of steps) {
      const errs = stepErrors(step, data);
      const names = Object.keys(errs);
      if (names.length === 0) continue;
      setErrors(errs);
      if (step !== currentStep) {
        setStepIndex(contentSteps.indexOf(step));
        setBanner("A few required questions in this section still need answers.");
      } else {
        setBanner("Please answer the questions marked * before continuing.");
      }
      scrollToField(names[0]);
      return false;
    }
    setErrors({});
    return true;
  }

  async function goNext() {
    if (!validate()) return;
    setBanner(undefined);

    if (saveTimer.current) clearTimeout(saveTimer.current);
    await saveNow(currentStep, data);

    if (currentStep === lastStep) {
      await handleSubmit();
      return;
    }
    setStepIndex((i) => Math.min(i + 1, contentSteps.length - 1));
  }

  // Choosing a path on the welcome step, or switching partway through. Both
  // paths share field names, so every answer so far carries over; a switch
  // lands on the new path's first section with those answers filled in.
  async function choosePath(next: IntakePath) {
    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
      saveTimer.current = null;
    }
    const nextData = { ...data, intake_path: next };
    const firstStep = INTAKE_PATHS[next].steps[0].id;
    setData(nextData);
    setErrors({});
    setBanner(undefined);
    setStepIndex(1);
    await saveNow(firstStep, nextData);
  }

  function goBack() {
    setBanner(undefined);
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  // A debounced autosave can still be pending (up to AUTOSAVE_DEBOUNCE_MS
  // after the last keystroke) when the visitor asks to save and finish
  // later. Since that flow immediately requests a resume link and the
  // visitor may then navigate away, a pending timer would otherwise be
  // destroyed before it fires - silently dropping their most recent
  // changes (and the current step) from what the resume link restores.
  // Flush it synchronously first so the save-and-resume modal can only
  // open once everything typed so far is actually persisted.
  async function openSaveModal() {
    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
      saveTimer.current = null;
      await saveNow(currentStep, data);
    }
    setShowSaveModal(true);
  }

  async function handleSubmit() {
    setSubmitting(true);
    setSubmitError(undefined);
    try {
      const res = await fetch("/api/get-started/submit", { method: "POST" });
      const body = await res.json();
      if (!body.ok) {
        setSubmitError(body.error || "Something went wrong submitting your questionnaire.");
        return;
      }
      setPhase("complete");
    } catch {
      setSubmitError(
        "Something went wrong submitting your questionnaire. Your progress is saved — please try again in a moment."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (phase === "loading") {
    return <div className="py-24 text-center text-sm text-stone">Loading…</div>;
  }

  if (phase === "consent") {
    return (
      <div className="mx-auto max-w-[640px] px-6 py-16 sm:py-24">
        {banner && (
          <p role="status" className="mb-6 text-sm text-forest">
            {banner}
          </p>
        )}
        <ConsentStep onAgree={handleConsent} submitting={consentSubmitting} error={consentError} />
      </div>
    );
  }

  const pathSteps = INTAKE_PATHS[path].steps;

  if (phase === "complete") {
    return (
      <div>
        <ProgressTracker pathLabel={INTAKE_PATHS[path].label} steps={pathSteps} currentIndex={pathSteps.length} submitted />
        <div className="mx-auto max-w-[720px] px-6 py-16 sm:py-20">
          <CompletionStep data={data} />
        </div>
      </div>
    );
  }

  const isWelcome = currentStep === "welcome";
  const meta = SECTION_META[currentStep];
  const why = QUICK_WHY[currentStep];
  const sectionNumber = stepIndex; // welcome is index 0
  const SectionComponent = SECTION_COMPONENTS[currentStep];
  const otherPath: IntakePath = path === "quick" ? "full" : "quick";

  return (
    <div className={isWelcome ? "pb-16" : "pb-28"}>
      <ProgressTracker
        pathLabel={isWelcome ? null : INTAKE_PATHS[path].label}
        steps={pathSteps}
        currentIndex={stepIndex - 1}
      />

      <div className="mx-auto max-w-[720px] px-6 py-10">
        {banner && (
          <p role="status" className="mb-6 text-sm text-forest">
            {banner}
          </p>
        )}

        {isWelcome ? (
          <WelcomeStep onChoose={choosePath} />
        ) : (
          <>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-forest mb-2">
              Section {sectionNumber}
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-serif tracking-[-0.5px] text-near-black">
              {meta.title}
            </h2>
            <p className="mt-2 text-sm text-stone">{meta.subtitle}</p>
            <p className={`mt-1 text-xs text-stone ${why ? "mb-5" : "mb-8"}`}>
              {(REQUIRED_BY_STEP[currentStep] ?? []).length > 0 ? (
                <>
                  <span className="text-forest">*</span> Required
                </>
              ) : (
                "Every question in this section is optional."
              )}
            </p>
            {why && (
              <div className="mb-8 rounded-r-sm border-l-[3px] border-forest bg-forest-10 px-4 py-3">
                <p className="text-xs font-semibold text-deep-forest">{why.heading}</p>
                <p className="mt-1 text-xs text-near-black leading-relaxed">{why.body}</p>
              </div>
            )}
            <FieldErrorsContext.Provider value={errors}>
              {SectionComponent && <SectionComponent data={data} setField={setField} errors={errors} />}
            </FieldErrorsContext.Provider>
            {(path === "quick" || currentStep === "1") && (
              <p className="mt-2 text-xs text-stone leading-relaxed">
                {path === "quick"
                  ? "Have a more complex situation, or a few more minutes? "
                  : "Short on time? "}
                <button
                  type="button"
                  onClick={() => choosePath(otherPath)}
                  className="text-forest underline hover:text-deep-forest cursor-pointer"
                >
                  Switch to the {INTAKE_PATHS[otherPath].label}
                </button>
                . Your answers so far carry over.
              </p>
            )}
          </>
        )}
      </div>

      {!isWelcome && (
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-near-black/10 z-30">
        <div className="mx-auto max-w-[720px] px-6 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goBack}
            disabled={stepIndex === 0}
            className="min-h-11 px-4 text-sm font-medium text-near-black rounded-sm border border-near-black/15 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-warm-gray transition-colors cursor-pointer"
          >
            Back
          </button>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-xs text-stone">
              {saveStatus === "saving" && "Saving…"}
              {saveStatus === "saved" && "Saved"}
              {saveStatus === "error" && "Couldn't save just now"}
            </span>
            {!isWelcome && (
              <button
                type="button"
                onClick={openSaveModal}
                className="hidden sm:inline text-xs text-forest hover:text-deep-forest underline min-h-11"
              >
                Save & Finish Later
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={submitting}
            className="min-h-11 px-6 text-sm font-medium text-white bg-forest rounded-sm hover:bg-deep-forest disabled:opacity-60 transition-colors cursor-pointer"
          >
            {currentStep === lastStep ? (submitting ? "Submitting…" : "Submit") : "Continue"}
          </button>
        </div>
        {submitError && (
          <p role="alert" data-testid="form-error" className="text-center text-xs text-red-700 pb-2">
            {submitError}
          </p>
        )}
      </footer>
      )}

      {showSaveModal && (
        <SaveAndResumeModal
          email={getStr(data, "email")}
          onClose={() => setShowSaveModal(false)}
        />
      )}
    </div>
  );
}

function SaveAndResumeModal({ email: initialEmail, onClose }: { email: string; onClose: () => void }) {
  const [email, setEmail] = useState(initialEmail);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string>();

  async function send() {
    setStatus("sending");
    setError(undefined);
    try {
      const res = await fetch("/api/get-started/resume-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company: "" }),
      });
      const body = await res.json();
      if (!body.ok) {
        setError(body.error || "Something went wrong sending your link.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setError("Something went wrong sending your link.");
      setStatus("error");
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-near-black/40 px-6">
      <div className="w-full max-w-[420px] rounded-sm bg-white p-6 shadow-lg">
        {status === "sent" ? (
          <>
            <h3 className="text-base font-medium text-near-black">Check Your Inbox</h3>
            <p className="mt-2 text-sm text-stone">
              We&rsquo;ve sent a link to {email} — click it any time to pick up where you left off.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 min-h-11 px-5 text-sm font-medium text-white bg-forest rounded-sm hover:bg-deep-forest transition-colors cursor-pointer"
            >
              Done
            </button>
          </>
        ) : (
          <>
            <h3 className="text-base font-medium text-near-black">Save & Finish Later</h3>
            <p className="mt-2 text-sm text-stone">
              We&rsquo;ll e-mail you a link to pick up where you left off.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-4 w-full min-h-11 rounded-sm border border-near-black/15 px-3 py-2.5 text-sm outline-none focus:border-forest"
            />
            {error && (
              <p role="alert" data-testid="form-error" className="mt-2 text-xs text-red-700">
                {error}
              </p>
            )}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={send}
                disabled={status === "sending" || !email}
                className="min-h-11 px-5 text-sm font-medium text-white bg-forest rounded-sm hover:bg-deep-forest disabled:opacity-60 transition-colors cursor-pointer"
              >
                {status === "sending" ? "Sending…" : "E-Mail Me a Link"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 px-4 text-sm text-stone hover:text-near-black transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
