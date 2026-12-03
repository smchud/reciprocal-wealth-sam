"use client";

import type { PathStep } from "@/data/get-started-meta";

/**
 * Pinned progress tracker for both questionnaire paths. Shows the path,
 * which section the visitor is on, roughly how many minutes are left, and
 * every section still ahead, ending with the optional statements step so
 * it isn't a surprise.
 */
export default function ProgressTracker({
  pathLabel,
  steps,
  currentIndex,
  submitted = false,
}: {
  /** null on the welcome step, before a path is chosen. */
  pathLabel: string | null;
  steps: PathStep[];
  /** Index into `steps` of the section on screen; -1 on the welcome step. */
  currentIndex: number;
  submitted?: boolean;
}) {
  const total = steps.length;
  const minutesLeft = steps.slice(Math.max(currentIndex, 0)).reduce((sum, s) => sum + s.minutes, 0);

  // Full wording from the sm breakpoint up; a shorter form on phones so the
  // path name beside it never gets cut off.
  let status: string;
  let statusShort: string;
  if (submitted) {
    status = "Submitted · One optional step left";
    statusShort = "Submitted";
  } else if (currentIndex < 0) {
    status = "Choose how you'd like to start";
    statusShort = "Choose a version";
  } else if (currentIndex === total - 1) {
    status = `Last section · About ${minutesLeft} min left`;
    statusShort = `Last · ${minutesLeft} min left`;
  } else {
    status = `Section ${currentIndex + 1} of ${total} · About ${minutesLeft} min left`;
    statusShort = `${currentIndex + 1} of ${total} · ${minutesLeft} min left`;
  }

  const currentLabel = submitted ? "Share statements (optional)" : steps[currentIndex]?.short;

  return (
    <div
      data-testid="progress-tracker"
      className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-sm border-b border-near-black/10"
    >
      <div className="mx-auto max-w-[720px] px-6 py-3">
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-forest truncate">
            {pathLabel ?? "Welcome"}
          </p>
          <p className="text-[11px] uppercase tracking-wide text-stone text-right shrink-0">
            <span className="hidden sm:inline">{status}</span>
            <span className="sm:hidden">{statusShort}</span>
          </p>
        </div>

        {pathLabel && (
          <ol className="flex gap-1.5" aria-label="Questionnaire progress">
            {steps.map((step, i) => {
              const done = submitted || i < currentIndex;
              const current = !submitted && i === currentIndex;
              return (
                <li key={step.id} className="flex-1 min-w-0" aria-current={current ? "step" : undefined}>
                  <div
                    className={`h-[4px] rounded-full transition-colors duration-300 ${
                      done ? "bg-forest" : current ? "bg-forest-50" : "bg-warm-gray"
                    }`}
                  />
                  <span
                    className={`hidden sm:block mt-1.5 truncate text-[10px] leading-tight ${
                      current ? "text-near-black font-medium" : done ? "text-forest" : "text-stone"
                    }`}
                  >
                    {step.short}
                  </span>
                  <span className="sr-only">
                    {done ? " (done)" : current ? " (current)" : " (ahead)"}
                  </span>
                </li>
              );
            })}
            <li className="flex-1 min-w-0" aria-current={submitted ? "step" : undefined}>
              <div
                className={`h-[4px] rounded-full border border-dashed ${
                  submitted ? "border-forest bg-forest-25" : "border-stone/60"
                }`}
              />
              <span
                className={`hidden sm:block mt-1.5 truncate text-[10px] leading-tight ${
                  submitted ? "text-near-black font-medium" : "text-stone"
                }`}
              >
                {total > 4 ? "Statements" : "Statements (optional)"}
              </span>
              {total > 4 && <span className="sr-only"> (optional)</span>}
            </li>
          </ol>
        )}

        {pathLabel && currentLabel && (
          <p className="sm:hidden mt-1.5 text-[11px] text-near-black">Now: {currentLabel}</p>
        )}
      </div>
    </div>
  );
}
